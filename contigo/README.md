# 💙 Contigo — App de bienestar mental

Diario emocional con IA para personas que no la están pasando bien.

---

## Cómo publicar en Vercel (sin experiencia técnica)

### Paso 1 — Crear cuenta en GitHub (gratis)
1. Ve a https://github.com y crea una cuenta
2. Haz clic en **"New repository"** (botón verde)
3. Nombre: `contigo-app`
4. Déjalo en **Public** y haz clic en **"Create repository"**

### Paso 2 — Subir el código
En la página de tu nuevo repositorio, verás un botón que dice **"uploading an existing file"**.
Haz clic ahí y sube TODOS los archivos de esta carpeta.

O si tienes git instalado:
```bash
git init
git add .
git commit -m "primera versión de contigo"
git remote add origin https://github.com/TU-USUARIO/contigo-app.git
git push -u origin main
```

### Paso 3 — Obtener tu API key de Claude
1. Ve a https://console.anthropic.com
2. Crea una cuenta (necesitas tarjeta de crédito, el uso inicial es muy barato)
3. En el menú izquierdo: **API Keys** → **Create Key**
4. Copia la key (empieza con `sk-ant-api03-...`)
5. ⚠️ Guárdala en un lugar seguro — solo se muestra una vez

### Paso 4 — Publicar en Vercel
1. Ve a https://vercel.com y crea cuenta con tu GitHub
2. Haz clic en **"Add New Project"**
3. Selecciona tu repositorio `contigo-app`
4. Antes de hacer deploy, en la sección **"Environment Variables"** agrega:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** pega tu key de Anthropic
5. Haz clic en **"Deploy"**
6. ¡Listo! En 2-3 minutos tendrás un link tipo `contigo-app.vercel.app`

---

## Costos estimados

| Servicio | Costo |
|----------|-------|
| GitHub | Gratis |
| Vercel (hosting) | Gratis |
| Anthropic API | ~$0.003 por conversación (muy barato) |

Para 100 usuarios activos al día → menos de $10 USD/mes en API.

---

## Estructura del proyecto

```
contigo/
├── pages/
│   ├── index.js        ← La app completa (4 pestañas)
│   ├── _app.js         ← Configuración de Next.js
│   └── api/
│       └── chat.js     ← Conexión con Claude API
├── lib/
│   └── storage.js      ← Guardar entradas localmente
├── styles/
│   └── globals.css     ← Estilos de la app
├── package.json
├── next.config.js
└── .env.example        ← Plantilla para la API key
```

---

## Próximos pasos sugeridos

1. **Fase 2** — Agregar Supabase para cuentas de usuario y datos en la nube
2. **Fase 3** — Convertir a app móvil con Expo/React Native
3. **Fase 4** — Política de privacidad y aviso médico formal

---

## Líneas de ayuda en Chile

- 🚨 **Fono Salud:** 800 320 600 (gratis, 24/7)
- 🏥 **Orientación:** 600 360 7777
- 🌐 **Minsal:** https://www.saludable.gob.cl/salud-mental/
