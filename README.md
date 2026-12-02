# Gastos

App web instalable (PWA) para llevar el balance de gastos e ingresos de un hogar.

- **Sin datos en el código.** Cada instalación empieza vacía.
- **Cifrado de extremo a extremo.** Los datos se cifran en el dispositivo (AES-256-GCM) con una clave derivada de la contraseña del hogar (PBKDF2, 600.000 iteraciones). El servidor solo guarda texto cifrado.
- **Dispositivo registrado.** La contraseña del hogar se escribe una vez en cada dispositivo. La clave queda guardada como *no extraíble* y opcionalmente protegida con Face ID.
- **Extractos leídos en el móvil.** PDF, Excel (.xlsx) o CSV: el archivo no sale del dispositivo.
- **Hogares independientes.** Cada hogar tiene sus datos y su contraseña. Un amigo puede crear el suyo en la misma app sin ver nada de los demás.

## Estado
Publicada en https://l-rero.github.io/gastos/ y conectada al proyecto de Supabase «Gastos» (esquema instalado y aislamiento entre hogares comprobado).

## Puesta en marcha (para otra instalación)

### 1. Supabase (base de datos)
1. Crea un proyecto en supabase.com (región Europa).
2. Abre **SQL Editor → New query**, pega el contenido de `supabase/schema.sql` y pulsa **Run**.
3. En **Authentication → URL Configuration**, pon como *Site URL* la dirección de la app (paso 2), por ejemplo `https://USUARIO.github.io/gastos/`, y añádela también en *Redirect URLs*.
4. En **Project Settings → API**, copia la *Project URL* y la clave *anon public* en `config.js`.

### 2. GitHub Pages (alojamiento)
1. Sube esta carpeta a un repositorio (por ejemplo `gastos`).
2. En **Settings → Pages**, elige *Deploy from a branch*, rama `main` y carpeta `/ (root)`.
3. Activa la verificación en dos pasos en tu cuenta de GitHub: quien controle el repositorio controla el código de la app.

### 3. Instalar en el iPhone
Abre la dirección en **Safari** y pulsa **Compartir → Añadir a pantalla de inicio**.

## Pasar los datos entre instalaciones
En **Ajustes → Copia de seguridad**, exporta una copia en un dispositivo (o en el modo local) e impórtala en el otro (o en el hogar en la nube). Al importar puedes unirla a los datos que ya hay o reemplazarlos.

## Publicar cambios
La app usa versiones 1.0, 1.1, 1.2… (el salto a 2.0 solo cuando se decida). En cada publicación:
1. Sube `APP_V` en `js/version.js` y añade sus notas al principio de `NOTES` (se muestran una vez al abrir la app tras actualizarla y quedan en Ajustes → Preferencias).
2. Cambia `VERSION` en `sw.js` (por ejemplo `gastos-1.1`) para que los móviles descarguen la versión nueva.

## Seguridad: qué protege y qué no
| Protegido | No protegido |
|---|---|
| Datos ilegibles en el servidor, aunque haya una filtración | Un móvil desbloqueado con la app abierta (activa Face ID) |
| Cada hogar solo ve lo suyo (RLS y cifrado) | Olvidar la contraseña del hogar: los datos no se pueden recuperar |
| Los PDF no salen del dispositivo | Que alguien modifique el código publicado (protege tu cuenta de GitHub) |
