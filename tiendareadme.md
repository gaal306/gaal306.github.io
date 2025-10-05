# Tienda Barça FUT

Demo de tienda online para **comprar, vender e intercambiar merchandising del FC Barcelona**.  
Esta aplicación es una versión **local y educativa**, donde todos los datos se almacenan en el navegador usando `localStorage`.

---

## 🗂 Estructura del proyecto


---

## ⚡ Funcionalidades

- **Explorar productos**: camisetas, sudaderas y accesorios del Barça.
- **Filtrar productos**:
  - Por tipo (camiseta, sudadera, accesorio)
  - Por talla (XS, S, M, L, XL)
  - Por precio máximo
  - Búsqueda por palabra clave en título o descripción
- **Carrito de compras**:
  - Añadir productos
  - Visualizar cantidad y total
  - Vaciar carrito
  - Simulación de pago
- **Vender productos**:
  - Formulario para agregar artículos a la tienda (demo local)
  - Campos: título, tipo, talla, precio, condición, descripción
- **Modal de producto**: ver detalle de un artículo y opciones de compra o contacto con vendedor (simulado)
- **Cuenta demo**:
  - Guardar nombre y correo electrónico localmente

---

## 🚀 Cómo usar el proyecto

1. Descargar o clonar la carpeta del proyecto.
2. Abrir `index.html` en cualquier navegador moderno (Chrome, Edge, Firefox, Safari).
3. Explorar la interfaz:
   - **Sidebar izquierda**: filtros, búsqueda y botones de acción.
   - **Catálogo central**: todos los productos disponibles.
   - **Carrito**: botón en el header para ver y gestionar productos añadidos.
4. Interactuar con productos:
   - **Comprar**: añade el producto al carrito.
   - **Ver**: abre un modal con detalles del producto.
5. Para vender un producto:
   - Clic en **Vender**, llenar el formulario y publicar.
   - Los productos se guardan en `localStorage`.
6. Para simular un pago:
   - Abrir el carrito y clic en **Pagar**, luego **Confirmar pago**.

---

## 🛠 Tecnologías usadas

- **HTML5**: estructura de la página
- **CSS3**: estilos y diseño responsive
- **JavaScript**: lógica del carrito, filtros, modales y almacenamiento local (`localStorage`)
- **LocalStorage**: almacenamiento persistente de productos, carrito y datos de usuario
- **Responsive design**: funciona en escritorio y tablets

---

## 📌 Notas importantes

- Todos los datos se almacenan **localmente en el navegador**. No hay backend ni base de datos remota.
- Las imágenes de productos son **placeholders** con degradados.
- El pago es solo una **simulación**, no se realiza ninguna transacción real.
- Para restaurar la tienda a sus datos de ejemplo, borra el `localStorage` del navegador.
- Ideal para aprender sobre:
  - Almacenamiento local
  - Manipulación del DOM
  - Eventos en JavaScript
  - Diseño de interfaces tipo e-commerce

---

## 🔧 Personalización

- Cambiar colores: editar variables CSS en `:root` en `style.css`
- Agregar productos por defecto: modificar el array `demoProducts` en `script.js`
- Ajustar catálogo o filtros: modificar las funciones `renderCatalog()` y `applyFilters()`
- Modificar carrito o pagos: ajustar las funciones `addToCart()`, `updateCartUI()` y `checkoutAction()`

---

## 📖 Autor

Creado como **proyecto educativo/demo** de Tienda Barça FUT.  
Perfecto para practicar **HTML, CSS y JavaScript** en un entorno de tienda online.

---

## 🖼 Vista previa

