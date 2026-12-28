# 🍸 Cocktails - Explorador de Coctelería

Aplicación web responsive para descubrir, buscar y guardar cócteles, desarrollada con **Angular** y **Tailwind CSS** consumiendo la API pública de [TheCocktailDB](https://www.thecocktaildb.com/).

---

## 📸 Demo

| Búsqueda y scroll infinito (Desktop) | Favoritos y vista de detalle (Desktop) | Diseño responsive (Mobile) |
| :---: | :---: | :---: |
| ![Búsqueda y scroll infinito](docs/demo-search.gif) | ![Favoritos y detalle](docs/demo-favorites.gif) | ![Vista mobile](docs/demo-mobile.gif) |


## ✨ Funcionalidades principales

- **Listado con scroll infinito:** carga progresiva de cócteles mediante `IntersectionObserver` y `loading="lazy"` en imágenes.
- **Búsqueda multipropósito:** filtrado por **Nombre**, **Ingrediente** o **ID**, con validaciones de entrada (límite de caracteres y solo números para ID).
- **Vista de detalle:** muestra ingredientes, medidas, categoría, tipo de vaso e instrucciones de preparación.
- **Gestión de favoritos:** agregar/quitar cócteles desde la tarjeta, con contador reactivo en el header y persistencia local.
- **Diseño responsive (estética *Speakeasy*):** tema oscuro con acentos ámbar y tipografía *Playfair Display*; tarjetas horizontales en mobile para facilitar la lectura, y grilla de 2 a 4 columnas en tablet/escritorio.
- **Accesibilidad:** uso de atributos ARIA (`aria-label`, `aria-haspopup`, `aria-expanded`, `role="menu"`, `role="alert"`, `aria-live`).

---

## 📁 Estructura del proyecto

El proyecto sigue una organización orientada a **dominios** (`domains`) y alias de TypeScript (`@domains`, `@env`) para mantener los imports limpios y escalables:

```text
src/
├── environments/               # Configuración de variables (URL base de la API)
└── app/
    ├── app.ts / app.html       # Layout principal y barra de navegación
    ├── app.routes.ts           # Definición de rutas y títulos dinámicos
    └── domains/
        └── cocktails/
            ├── cocktail.ts               # Modelos e interfaces TypeScript
            ├── cocktail-api.ts           # Servicio HTTP con httpResource
            ├── cocktail-favorites.ts     # Estado y persistencia de favoritos
            ├── cocktail-search-state.ts  # Persistencia de búsqueda y posición de scroll
            ├── components/
            │   └── cocktail-card/      # Tarjeta reutilizable con menú contextual
            └── pages/
                ├── cocktail-list-page/       # Inicio, buscador e infinite scroll
                ├── cocktail-detail-page/     # Detalle del cóctel
                └── cocktail-favorites-page/  # Listado de favoritos guardados
```

---

## 🛠️ Decisiones técnicas

- **Angular Signals y `ChangeDetectionStrategy.OnPush`:** se utilizó el modelo reactivo basado en Signals (`signal`, `computed`, `effect`) junto con `OnPush` en los componentes para minimizar ciclos innecesarios de detección de cambios y simplificar el manejo de estado sin sobrecargar con RxJS donde no hace falta.
- **`httpResource` para consumo de API:** permite declarar peticiones HTTP reactivas vinculadas directamente a signals (`query`, `searchType`, `id`), exponiendo de forma nativa los estados `isLoading()`, `error()` y `value()`.
- **Manejo de inconsistencias de la API:** el endpoint `filter.php` de TheCocktailDB devuelve el string `"no data found"` en lugar de un array vacío cuando no hay coincidencias. Se incorporó una validación con `Array.isArray()` en el estado derivado (`allCocktails`) para garantizar una UI estable y mostrar el estado vacío correspondiente.
- **Tailwind CSS:** elegido para iterar rápido el diseño, mantener consistencia en la paleta de colores y adaptar el layout de las tarjetas entre mobile (horizontal) y desktop (vertical) sin escribir CSS repetitivo.
- **Paginación en cliente con `IntersectionObserver`:** como la API devuelve el listado completo de resultados en una sola respuesta, se implementó paginación progresiva en el frontend para evitar renderizar decenas de imágenes a la vez y mejorar el rendimiento inicial

---

## 🚀 Cómo ejecutar y probar la aplicación

### Requisitos previos
- **Node.js** (v20 o superior recomendado)
- **npm**

### Instalación y ejecución local

1. Clonar el repositorio:
   ```bash
   git clone http://slnxbitbucket01:7990/scm/~sberteloot/angular_mele.git
   cd angular_mele
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   npm start
   ```
   La aplicación quedará disponible en `http://127.0.0.1:4200/`.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
