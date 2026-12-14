# \# Pokédex

# 

# \## Descripción

# 

# Pokédex es una aplicación web desarrollada mediante Next.js, React, TypeScript y Tailwind CSS v4 que permite consultar información sobre diferentes Pokémon y guardar aquellos que más le gusten al usuario.

# 

# El objetivo es desarrollar una aplicación utilizando App Router, combinando Server Components y Client Components, rutas dinámicas, una API externa y una API propia.

# 

# ¡Hazte con todos!

# 

# \## Cómo ejecutar el proyecto

# 

# 1\. Clonar o descargar el repositorio.

# 

# 2\. Abrir la carpeta del proyecto.

# 

# 3\. Instalar las dependencias mediante `npm install`.

# 

# 4\. Ejecutar el proyecto mediante `npm run dev`.

# 

# 5\. Abrir en el navegador la dirección `http://localhost:3000`.

# 

# \## Funcionamiento

# 

# \- La aplicación dispone de tres páginas principales: Inicio, Pokémon y Favoritos.

# 

# \- La barra de navegación permite desplazarse entre las diferentes páginas mediante `Link` de Next.js.

# 

# \- El catálogo obtiene los primeros 20 Pokémon mediante una petición a PokéAPI realizada desde el servidor.

# 

# \- Las tarjetas se generan dinámicamente mediante `map()`.

# 

# \- Cada tarjeta muestra el nombre y la imagen del Pokémon, además de un botón para añadirlo a favoritos.

# 

# \- Al seleccionar un Pokémon se accede a su página de detalle mediante una ruta dinámica `\[slug]`.

# 

# \- La página de detalle muestra el nombre, la imagen, la altura, el peso y la experiencia del Pokémon.

# 

# \- Si se intenta acceder a un Pokémon inexistente, se muestra una página personalizada mediante `notFound()`.

# 

# \- Los errores inesperados durante la carga de los Pokémon se gestionan mediante `error.tsx`.

# 

# \- La aplicación dispone de una API propia mediante un Route Handler situado en `api/favoritos/route.ts`.

# 

# \- Mediante una petición POST se añaden Pokémon a favoritos.

# 

# \- Mediante una petición GET se recuperan los Pokémon almacenados.

# 

# \- La API valida los datos recibidos y evita añadir Pokémon duplicados.

# 

# \- El botón de favoritos informa al usuario del resultado de la operación.

# 

# \- La página de favoritos permite consultar los Pokémon guardados y acceder a sus respectivas páginas de detalle.

# 

# \- Los favoritos se almacenan en memoria, por lo que se pierden al reiniciar el servidor.

# 

# \## Decisiones tomadas

# 

# \- Se utiliza Next.js con App Router para organizar las páginas y rutas de la aplicación.

# 

# \- Se utiliza un layout principal que contiene la barra de navegación y un layout anidado para la sección de Pokémon.

# 

# \- Se utiliza PokéAPI como fuente externa de información.

# 

# \- El catálogo y las páginas de detalle se implementan mediante Server Components, realizando las peticiones directamente desde el servidor.

# 

# \- El botón de favoritos se implementa mediante un Client Component reutilizable llamado `BotonFavorito`.

# 

# \- Se utilizan props para proporcionar al botón el nombre del Pokémon correspondiente.

# 

# \- Se utiliza `useState` para gestionar los mensajes que aparecen al añadir un Pokémon a favoritos.

# 

# \- La página de favoritos utiliza `useEffect` y `useState` para recuperar y mostrar los datos de la API propia.

# 

# \- Los favoritos se almacenan en memoria mediante `globalThis`, evitando la necesidad de utilizar una base de datos.

# 

# \- Se utilizan los códigos de estado HTTP 200, 201, 400 y 409 para representar los diferentes resultados de las operaciones de la API.

# 

# \- Se utilizan Tailwind CSS v4 y colores personalizados mediante `@theme` para mantener una estética común.

# 

# \- Grid se utiliza para distribuir las tarjetas y adaptar su distribución a diferentes resoluciones.

# 

# \- Las imágenes del catálogo se obtienen utilizando el identificador presente en las URL proporcionadas por PokéAPI.

# 

# \- Se ha decidido no incluir imágenes en la página de favoritos, almacenando únicamente el nombre de cada Pokémon para simplificar la estructura de los datos y evitar modificaciones innecesarias en la API.

# 

# \## Uso de IA

# 

# \### Herramienta utilizada

# 

# Durante el desarrollo he utilizado ChatGPT como herramienta de apoyo para resolver dudas sobre Next.js, React, TypeScript y Tailwind CSS.

# 

# \### Qué he delegado a la IA

# 

# La IA se ha utilizado principalmente para organizar el desarrollo, proponer la estructura del proyecto, generar fragmentos de código, comprender los conceptos de Next.js, detectar errores, estudiar alternativas de implementación y ayudar en la redacción y organización del README.

# 

# El desarrollo se ha realizado de forma progresiva, implementando las diferentes funcionalidades y solicitando explicaciones sobre el código utilizado.

# 

# \### Prompts utilizados

# 

# Dos prompts reales relevantes realizados durante el desarrollo fueron:

# 

# \- "me explicas boton favorito??? sobre todo quiero saber de donde salen los props"

# 

# \- "por que me sale esto al intentar mapear en la pagina de favoritos"

# S

# \## Autopsia

# 

# \### 1. Almacenamiento de favoritos en memoria

# 

# Una decisión discutible ha sido almacenar los Pokémon favoritos en un array mediante `globalThis`, en lugar de utilizar una base de datos.

# 

# La alternativa que descarté fue utilizar una base de datos que permitiera almacenar los favoritos de forma permanente.

# 

# Elegí utilizar un almacenamiento en memoria porque el objetivo principal de la práctica es comprender el funcionamiento de los Route Handlers y la comunicación entre el cliente y el servidor. De esta forma se reduce la complejidad del proyecto y se evita introducir tecnologías adicionales.

# 

# Sin embargo, esta decisión implica que los favoritos se pierden al reiniciar el servidor y que los datos almacenados son compartidos entre los usuarios que utilizan la misma instancia de la aplicación.

# 

# \### 2. Ausencia de imágenes en la página de favoritos

# 

# Otra decisión discutible ha sido mostrar únicamente los nombres de los Pokémon en la página de favoritos, a pesar de que el catálogo principal sí dispone de imágenes.

# 

# Inicialmente intenté reutilizar la forma en la que se generan las imágenes del catálogo. Sin embargo, los objetos almacenados en favoritos únicamente contienen el nombre del Pokémon, por lo que no disponen de la URL necesaria para obtener su identificador.

# 

# La alternativa que descarté fue modificar la API propia, las props del botón y la estructura de los favoritos para almacenar también la imagen de cada Pokémon.

# 

# Decidí mantener la implementación original porque el nombre es suficiente para identificar al Pokémon y acceder a su página de detalle, donde sí se muestra su imagen.

# 

# Aunque esta decisión hace que la página de favoritos sea visualmente más sencilla, permite mantener una estructura de datos reducida y evitar modificaciones innecesarias en una funcionalidad que ya funciona correctamente.

