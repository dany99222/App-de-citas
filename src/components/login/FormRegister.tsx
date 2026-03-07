"use client";
import { signUp } from "@/lib/auth-client";
import {
  shemaRegister,
  typeRegister,
} from "@/src/validations/validationsRegister";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";

const initialvalues: typeRegister = {
  name: "",
  email: "",
  password: "",
  confirmedPassword: "",
};

export default function FormRegister() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(shemaRegister),
    defaultValues: initialvalues,
  });

  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit: SubmitHandler<typeRegister> = async (data) => {
    setServerError(null);

    await signUp.email(
      {
        name: data.name,
        email: data.email,
        password: data.password,
      },
      {
        onSuccess: () => {
          toast.success("Usuario creado correctamente");
          router.push("/login");
          reset();
        },
        onError: (ctx) => {
            console.log(ctx.error.code)
          if (ctx.error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
            toast.error("Ya existe una cuenta con este email")
            setError("email", {
              message: "Ya existe una cuenta con este email",
            });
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
            {/* name, email, password */}
            <label className="block text-lg font-semibold" htmlFor="">
              Nombre
            </label>
            {errors.name && (
              <p className="text-red-500">{errors.name.message}</p>
            )}
            <input
              placeholder="ej: Luis Daniel"
              type="text"
              {...register("name")}
              className="p-2 rounded block w-full border border-gray-700"
              id="name"
            />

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

            <label className="block text-lg font-semibold" htmlFor="">
              Confirmar password
            </label>
            {errors.confirmedPassword && (
              <p className="text-red-500">{errors.confirmedPassword.message}</p>
            )}
            <input
              placeholder="*******"
              type="password"
              {...register("confirmedPassword")}
              className="p-2 rounded block w-full border border-gray-700"
              id="confirmedPassword"
            />
          </div>
        </fieldset>
        <input
          type="submit"
      value={isSubmitting ? "Cargando..." : "Registrar"}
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
