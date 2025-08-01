import express from 'express';
import 'dotenv/config';
import { initializeDb } from './database';
import apiRoutes from './routes/index';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API do SGHSS VidaPlus está no ar!');
});

// Rotas principais da API
app.use('/api', apiRoutes);

const startServer = async () => {
  await initializeDb();
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
};

startServer();