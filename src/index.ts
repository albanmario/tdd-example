import express from 'express';
import postsRouter from './routes/posts';

const app = express();
app.use(express.json());

app.use('/posts', postsRouter);

const port = process.env.PORT ?? 3000;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
