"use client";
import { signIn } from "@/lib/auth-client";
import { shemaLogin, typeLogin } from "@/src/validations/validationLogin";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";

const initialvalues: typeLogin = {
  email: "",
  password: "",
};

export default function FormRegister() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<typeLogin>({
    resolver: zodResolver(shemaLogin),
    defaultValues: initialvalues,
  });

  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit: SubmitHandler<typeLogin> = async (data) => {
    setServerError(null);

    await signIn.email(
      {
        email: data.email,
        password: data.password,
      },
      {
        onSuccess: (ctx) => {
          toast.success(`Bienvenido ${ctx.data.user.name}`);
          router.push("/appointment");
          reset();
        },
        onError: (ctx) => {
          if (ctx.error.code === "INVALID_EMAIL_OR_PASSWORD") {
            toast.error("Email o contraseña incorrectos");
            setError("email", { message: "Email o contraseña incorrectos" });
          } else {
            setServerError("Ocurrió un error, intenta de nuevo");
          }
        },
      },
    );
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset>
          <legend className="text-center">Tus Datos</legend>
          <div className="flex flex-col gap-2 ">
            <label className="block text-lg font-semibold" htmlFor="">
              Email
            </label>
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}

            <input
              placeholder="ej: email@email.com"
              type="email"
              {...register("email")}
              className="p-2 rounded block w-full border border-gray-700"
              id="email"
            />

            <label className="block text-lg font-semibold" htmlFor="">
              Password
            </label>
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
            <input
              placeholder="********"
              type="password"
              {...register("password")}
              className="p-2 rounded block w-full border border-gray-700"
              id="password"
            />
          </div>
        </fieldset>
        <input
          type="submit"
          value={isSubmitting ? "Cargando..." : "Iniciar Sesión"}
          disabled={isSubmitting}
          className="block mt-5 p-2 bg-blue-700 w-full text-white font-semibold rounded hover:bg-blue-800 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        />
        {serverError && (
          <p className="text-red-500 text-sm text-center">{serverError}</p>
        )}
      </form>
    </>
  );
}
