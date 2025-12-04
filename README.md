
## Qué incluye este paquete
- Integración con MockAPI: `https://6924fc0082b59600d721f80a.mockapi.io`
- CRUD completo (crear/editar/eliminar/leer) productos.
- Listado en tarjetas (cards) con imagen, precio y descripción truncada.
- Editar y eliminar productos desde la tarjeta (con modal de confirmación).
- Carrito de compras (context), autenticación simulada (AuthContext), rutas protegidas.
- Estilos minimalistas en `src/styles.css` y uso de Bootstrap para grillas.
- Notificaciones con `react-toastify`.
- Modal mejorado usando `react-bootstrap` y animaciones incluidas.
- Tests básicos para componentes con React Testing Library (archivos en `src/__tests__`).

## Requisitos
- Node.js 18+ recomendado
- npm o yarn

## Instalación y ejecución
1. Instalar dependencias:
```bash
npm install
```
> Nota: se agregaron dependencias nuevas (`react-bootstrap`, `@testing-library/react`, `@testing-library/jest-dom`) — npm actualizará package.json localmente cuando ejecutes `npm install`.

2. Levantar la aplicación en modo desarrollo:
```bash
npm start
```

3. Ejecutar tests:
```bash
npm test
```

## Notas técnicas
- `src/api.js` contiene las funciones `getProducts, getProduct, createProduct, updateProduct, deleteProduct` contra MockAPI.
- `ProductsProvider` envuelve la app desde `App.jsx` (solucionando el error de `useProducts()` undefined).
- `src/styles.css` contiene la apariencia minimal y moderna.
- `src/components/ModalConfirm.jsx` se reescribió para usar `react-bootstrap` Modal.
- Tests de ejemplo en `src/__tests__/ProductCard.test.jsx` validan render y botones principales.

## Deploy rápido

**Vercel:** conectar repo y listo. Asegurate de configurar `REACT_APP_API_BASE` si hace falta.

**Netlify:** build command `npm run build`, publish `build/`.
