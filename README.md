# Posts Transform API

Pequeña API en Node.js + TypeScript que consume `https://jsonplaceholder.typicode.com/posts`, agrupa los posts por `userId` y expone el resultado en un endpoint.

Endpoints:

- `GET /posts/grouped` — retorna un objeto donde cada clave es un `userId` y el valor es un array de posts.

Instalación:

```bash
npm install
npm run dev
```

Prueba rápida:

```bash
curl http://localhost:3000/posts/grouped
```
# tdd-example
