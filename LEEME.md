# Los Premios del Grupo: cómo subirlo a Vercel

1. Sube esta carpeta a un repo de GitHub (o usa `vercel` desde la terminal).
2. En Vercel importa el proyecto (Framework: Other).
3. Storage / Marketplace -> agrega **Upstash Redis** (plan gratis) y conéctalo al proyecto.
   Crea solas las variables KV_REST_API_URL y KV_REST_API_TOKEN.
4. Settings -> Environment Variables -> ADMIN_PASSWORD = la contraseña que quieras.
5. Redeploy.

Amigos: abren el link, eligen su nombre y votan. Su nombre desaparece para todos.
Organizador: pestaña "Resultados" con tu contraseña.
Reiniciar: en el panel de Upstash borra las llaves `voted` y `votes`.
