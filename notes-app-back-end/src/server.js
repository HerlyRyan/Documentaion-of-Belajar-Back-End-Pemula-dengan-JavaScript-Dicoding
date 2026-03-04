import e from 'express';
import router from './routes.js';
import cors from 'cors';

const app = e();
const port = process.env.PORT || 3000;
const host = process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0';

// to receive json request
app.use(e.json());
app.use(
  cors({
    origin: 'http://localhost:8080',
  }),
);
app.use('/', router);

app.listen(port, host, () => {
  console.log(`Server berjalan di http://${host}:${port}`);
});
