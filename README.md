# AngularJS + Webpack

Estructura mínima para ejecutar una aplicación AngularJS con Webpack 5. Mantiene la API de AngularJS y usa una bifurcación comunitaria con parches de seguridad, ya que el paquete oficial terminó su soporte.

## Tecnologías relevantes

- **AngularJS LTS** (`@brickhouse-tech/angular-lts@^1.10.16` bajo el alias `angular`)
- **Webpack `^5.113.0`**, **webpack-cli `^7.3.3`** y **webpack-dev-server `^6.3.0`**
- **css-loader `^7.1.5`** y **style-loader `^4.0.0`**
- **Bootstrap CSS (`bootstrap-css-only ^4.4.1`)**
- **Node.js `>=22.15`** y ejecutor de pruebas nativo `node --test`

## Requisitos

- Node.js 22.15 o posterior
- npm

## Instalación

```bash
npm ci
```

## Comandos

```bash
npm run dev     # Servidor de desarrollo local en http://localhost:9000
npm run build   # Genera el paquete de producción en dist/
npm test        # Ejecuta las pruebas automatizadas
npm run audit   # Revisa las dependencias instaladas
```

El servidor de desarrollo escucha únicamente en la interfaz local. No debe usarse para publicar la aplicación; para despliegues, sirve el contenido de `dist/` con un servidor web de producción.

## Estructura

```text
src/
  app/
    app.module.js             # Módulo principal
    app.component.js          # Componente raíz
    app.component.html        # Plantilla raíz
    app.component.css         # Estilos raíz
    componets/components.js   # Módulo para componentes de la aplicación
  index.html                  # Documento servido en desarrollo
webpack.config.js             # Compilación y servidor local
```

La dependencia `angular` es un alias npm a `@brickhouse-tech/angular-lts`, compatible con el API de AngularJS. Consulta su [repositorio y avisos de seguridad](https://github.com/brickhouse-tech/angular.js) para conocer su mantenimiento y alcance de parches. AngularJS oficial está fuera de soporte; la bifurcación es una dependencia de terceros y no equivale a soporte oficial de Google.
