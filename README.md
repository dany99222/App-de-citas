# 📅 CitasPro

App web para la gestión y administración de citas. Permite registrar pacientes, agendar citas, agregar notas por cita y llevar un historial completo — todo con autenticación multi-usuario para que cada profesional gestione sus propios datos de forma independiente.

## 🚀 Demo

> Crea tu propia cuenta en `/register` para comenzar.

## ✨ Funcionalidades

- **Autenticación completa** — registro, login y cierre de sesión con Better Auth
- **Multi-usuario** — cada usuario solo ve y gestiona sus propias citas
- **Gestión de citas** — crear, editar, finalizar y eliminar citas
- **Notas por cita** — agrega notas internas a cada cita
- **Historial** — visualiza citas pasadas y próximas con paginación
- **Dashboard** — resumen con tarjetas de estadísticas y gráfica de citas por día
- **Protección de rutas** — acceso restringido a usuarios autenticados

## 🛠️ Stack

| Tecnología | Uso |
|---|---|
| Next.js 16 | Framework principal |
| TypeScript | Tipado estático |
| Prisma 7 | ORM para base de datos |
| PostgreSQL (Neon) | Base de datos |
| Better Auth | Autenticación |
| Zod | Validación de schemas |
| React Hook Form | Manejo de formularios |
| Recharts | Gráficas del dashboard |
| Tailwind CSS | Estilos |
| shadcn/ui | Componentes de UI |

## 📦 Instalación

```bash
# Clonar repositorio
git clone https://github.com/dany99222/citas.git
cd citas

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales

# Generar cliente de Prisma
npx prisma generate

# Ejecutar migraciones
npx prisma migrate dev

# Iniciar en desarrollo
npm run dev
```

## 🔑 Variables de entorno

Crea un archivo `.env` con las siguientes variables:

```env
DATABASE_URL=tu_url_de_postgresql
BETTER_AUTH_SECRET=tu_secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📁 Estructura del proyecto

```
├── app/
│   ├── (auth)/          # Rutas públicas: login y register
│   ├── api/             # API Routes
│   ├── appointment/     # Gestión de citas
│   └── dashboard/       # Dashboard con estadísticas
├── lib/
│   ├── auth.ts          # Configuración Better Auth
│   ├── auth-client.ts   # Cliente de autenticación
│   └── prisma.ts        # Instancia de Prisma
├── src/
│   ├── actions/         # Server actions
│   ├── components/      # Componentes reutilizables
│   └── validations/     # Schemas de Zod
└── prisma/
    └── schema.prisma    # Modelos de la BD
```

## 👤 Autor

**dany99222** — [GitHub](https://github.com/dany99222)
