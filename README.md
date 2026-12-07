# Portafolio de Joaquin Vera

Recreación local del [tutorial de OualiCode](https://www.youtube.com/watch?v=lSdEulO_Csc) con React, Vite, Tailwind CSS y Framer Motion. La interfaz presenta los proyectos de Joaquin Vera y usa una paleta vino y terracota con un retrato personal.

## Ejecutar

Requiere Node.js 20.19+ de la rama 20 o Node.js 22.12 o posterior.

```sh
npm ci
npm run dev
```

Abre la dirección local que imprime Vite. Para comprobar la compilación y verla en modo de producción, ejecuta `npm run build` y después `npm run preview`.

## Personalizar

Edita `src/content.js` para cambiar el nombre, las habilidades, los proyectos y las áreas de trabajo. Los enlaces a repositorios, demos y perfiles sociales se muestran cuando agregas sus URL. El retrato y la captura del juego están en `src/assets` en dos tamaños JPEG. La versión pequeña se incluye en el sitio como respaldo si falla la descarga de la imagen grande. Si reemplazas un archivo, conserva la proporción y actualiza su ancho en `srcSet`.

El formulario valida los campos y prepara un borrador que se puede copiar. Al configurar un correo en `profile.email`, también aparece un botón para abrir el mensaje en la aplicación de correo.
