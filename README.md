# Portafolio

Recreación local del [tutorial de OualiCode](https://www.youtube.com/watch?v=lSdEulO_Csc) con React, Vite, Tailwind CSS y Framer Motion. La interfaz está en español y utiliza un retrato y vistas de proyectos propias.

## Ejecutar

Requiere Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior.

```sh
npm ci
npm run dev
```

Abre la dirección local que imprime Vite. Para comprobar la compilación y verla en modo de producción, ejecuta `npm run build` y después `npm run preview`.

## Personalizar

Edita `src/content.js` para cambiar el nombre, las habilidades, los proyectos, los servicios y los testimonios. Los proyectos y los testimonios incluidos son ejemplos. Los enlaces a repositorios, demos y perfiles sociales se muestran cuando agregas sus URL. El retrato se encuentra en `src/assets/realidad-virtual.webp`.

El formulario valida los campos y prepara un borrador que se puede copiar. Al configurar un correo en `profile.email`, también aparece un botón para abrir el mensaje en la aplicación de correo.
