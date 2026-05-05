# Potabot Netlify Sync

Proyecto para controlar Potabot desde un móvil y mostrar la pantalla pública en otro dispositivo.

## Importante

Para que funcione entre dispositivos se usa una Netlify Function (`/.netlify/functions/robot-state`) y Netlify Blobs.
Por eso no basta con subir un único HTML: hay que desplegar el proyecto completo con Git o Netlify CLI para que Netlify instale dependencias y prepare la función.

## Opción recomendada: Netlify CLI

```bash
npm install
npm install -g netlify-cli
netlify login
netlify link
netlify deploy --build --prod
```

## URLs

Pantalla pública:

```txt
/?modo=pantalla
```

Pantalla de control:

```txt
/?modo=control
```
