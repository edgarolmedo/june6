# Nuestro diario

Diario privado estilo Twitter para dos personas. Login con pregunta secreta, posts con texto, fotos y videos (Cloudinary), base de datos PostgreSQL.

## Requisitos

- Node.js 20+
- PostgreSQL
- Cuenta en [Cloudinary](https://cloudinary.com)

## Configuración

1. Instalar dependencias:

```bash
npm install
```

2. Copiar variables de entorno:

```bash
cp .env.example .env
```

3. Generar el hash de la respuesta secreta:

```bash
node scripts/hash-answer.mjs "vuestra respuesta secreta"
```

Pega el resultado en `SECRET_ANSWER_HASH` en `.env`.

4. Completar el resto de variables en `.env` (PostgreSQL, Cloudinary, nombres, `SESSION_SECRET`).

5. Crear las tablas:

```bash
npm run db:push
```

6. Iniciar en desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 16** (App Router + API Routes)
- **Prisma** + PostgreSQL
- **Cloudinary** (imágenes y videos)
- **JWT** en cookie httpOnly (jose)
- **Tailwind CSS 4**
