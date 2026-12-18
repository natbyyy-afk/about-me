# ABOUT ME ♡ — plataforma inicial

Aplicación web en Next.js + Supabase para crear perfiles ABOUT ME públicos.

## Funciones incluidas
- Inicio de sesión por enlace enviado al correo (sin contraseña).
- Creación de perfil con identificador público único.
- Editor con los 120 apartados aprobados.
- Respuestas editables y guardado en Supabase.
- Personalización de color, fondo, texto y tipografía.
- Subida de imágenes por apartado a Supabase Storage.
- Página pública compartible: `/p/tu-nombre`.
- Exportación a PDF desde el navegador (Imprimir > Guardar como PDF).

## Lo que necesitas
- Node.js 20 o superior.
- Una cuenta gratuita de Supabase.
- Una cuenta de Vercel (o un hosting compatible con Next.js).

## 1. Crear Supabase
1. Crea un proyecto en https://supabase.com.
2. Abre SQL Editor y ejecuta todo el archivo `supabase.sql`.
3. En Project Settings > API copia Project URL y anon/public key.
4. En Authentication > URL Configuration agrega la URL local `http://localhost:3000` y, más adelante, la URL de producción.

## 2. Configurar el proyecto
Copia `.env.example` como `.env.local` y completa:
```
NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_SUPABASE_ANON_KEY
```

## 3. Ejecutar localmente
```
npm install
npm run dev
```
Abre http://localhost:3000.

## 4. Publicar
1. Sube esta carpeta a un repositorio privado o público de GitHub.
2. Importa el repositorio en https://vercel.com.
3. En Vercel > Settings > Environment Variables agrega las dos variables de Supabase.
4. Despliega el proyecto.
5. En Supabase > Authentication > URL Configuration configura Site URL con el dominio final y agrega ese dominio a Redirect URLs.

## Consideraciones antes de abrir al público
- Los perfiles se crean como públicos por defecto. No publiques información sensible.
- Las imágenes subidas son públicas porque los perfiles se comparten públicamente.
- Para una plataforma abierta a gran escala conviene añadir límites anti-spam, moderación/reportes, borrado de cuenta y política de privacidad.
- No compartas nunca la `service_role` key. La aplicación solo utiliza la clave pública anon y políticas RLS.
- El slug se debe validar también en servidor/RPC si se amplían los flujos de edición.
