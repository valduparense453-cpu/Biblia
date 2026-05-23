# ✝ Biblia de Jerusalén — Guía de Publicación Completa

## 📁 ARCHIVOS EN ESTE PAQUETE
```
biblia-app/
├── index.html          ← App completa (abre esto en el navegador)
├── manifest.json       ← Config PWA (instalación como app)
├── sw.js               ← Service Worker (modo offline)
├── icons/
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-192.png
│   ├── icon-384.png
│   └── icon-512.png
└── INSTRUCCIONES-COMPLETAS.md  ← Este archivo
```

---

## 🌐 PASO 1 — PUBLICAR EN INTERNET GRATIS (GitHub Pages)

### ¿Qué es?
Tu app disponible en: `https://TU-USUARIO.github.io/biblia/`

### Pasos:
1. Crea cuenta GRATIS en https://github.com
2. Haz clic en "New repository"
3. Nombre: `biblia` → Selecciona **Public** → Clic "Create"
4. Arrastra TODOS los archivos de esta carpeta al repositorio
   (incluyendo la carpeta `icons/` completa)
5. Ve a **Settings** (arriba) → **Pages** (menú izquierdo)
6. En "Branch" selecciona `main` → Clic **Save**
7. Espera 2 minutos → Tu URL aparece en verde ✅

### ¡Listo! Puedes compartir ese link con quien quieras.

---

## 📱 PASO 2 — INSTALAR COMO APP (PWA) — Android e iPhone

### En Android (Chrome) — MÁS FÁCIL:
1. Abre tu URL de GitHub Pages en Chrome
2. Aparece un banner abajo: **"Instalar App Gratis"** → Toca "Instalar"
3. Si no aparece: menú ⋮ → "Añadir a pantalla de inicio"
4. ¡La app aparece en tu pantalla como cualquier otra app!

### En iPhone (Safari) — IMPORTANTE: DEBE SER SAFARI:
1. Abre tu URL en Safari (NO en Chrome)
2. Toca el botón "Compartir" (cuadro con flecha ↑)
3. Desliza abajo → "Añadir a pantalla de inicio"
4. Ponle nombre: "Biblia de Jerusalén" → Toca "Añadir"
5. ¡Aparece el icono dorado en tu pantalla de inicio!

### Características de la app instalada:
✅ Funciona SIN internet (modo offline)
✅ Se abre sin barra del navegador (pantalla completa)
✅ Icono en pantalla de inicio
✅ Notificaciones de recordatorio
✅ Guarda tu progreso automáticamente
✅ 100% GRATIS — sin App Store

---

## 📲 PASO 3 — GENERAR APK PARA ANDROID (app nativa)

### Opción A: PWABuilder (MÁS FÁCIL — 5 minutos)
1. Ve a https://www.pwabuilder.com
2. Ingresa tu URL de GitHub Pages
3. Clic "Start" → Espera el análisis
4. Clic "Android" → "Generate Package"
5. Descarga el APK
6. En tu Android: Ajustes → Seguridad → "Instalar apps desconocidas" → Activar
7. Instala el APK descargado

### Opción B: Capacitor (para desarrolladores)
```bash
# Instala Node.js desde https://nodejs.org
npm install -g @capacitor/cli

# En la carpeta del proyecto:
npm init -y
npm install @capacitor/core @capacitor/android
npx cap init "Biblia de Jerusalén" "com.biblia.jerusalen"
npx cap add android

# Copia el index.html a www/
mkdir www && cp index.html www/ && cp manifest.json www/ && cp sw.js www/ && cp -r icons www/

npx cap sync
npx cap open android
# En Android Studio: Build → Generate Signed Bundle/APK
```

---

## 🍎 PASO 4 — APP PARA iPHONE (App Store)
Para iPhone la opción más simple es la PWA (Paso 2).
Para publicar en App Store necesitas:
- Mac con Xcode (gratis)
- Cuenta Apple Developer ($99/año)
- Usar Capacitor con el plugin iOS:
  ```bash
  npx cap add ios
  npx cap open ios
  ```

---

## 🔧 OPCIONES ALTERNATIVAS DE HOSTING GRATIS

| Servicio | URL | Límite |
|----------|-----|--------|
| **GitHub Pages** | github.com | 1GB, sin límite tráfico |
| **Netlify** | netlify.com | 100GB/mes |
| **Vercel** | vercel.com | 100GB/mes |
| **Cloudflare Pages** | pages.cloudflare.com | Ilimitado |

### Netlify (alternativa rápida):
1. Ve a https://netlify.com → Crear cuenta
2. Arrastra la carpeta `biblia-app/` completa al área de drop
3. ¡Listo! Te da una URL automáticamente

---

## 💡 CONSEJOS FINALES

- **Cada vez que actualices** el código, sube de nuevo a GitHub y la web se actualiza automáticamente
- **El modo offline** guarda los recursos en el dispositivo del usuario
- **localStorage** guarda el progreso, notas y configuración del usuario en su dispositivo
- Para agregar tu propio texto bíblico: carga un archivo .epub o .pdf desde la pestaña "Libros"

---

✝ *"La Palabra de Dios es viva y eficaz." — Hebreos 4:12*
