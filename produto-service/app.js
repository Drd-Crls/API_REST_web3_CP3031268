import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import produtoRoutes from './routes/produto.routes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use('/produtos', produtoRoutes);

(async () => {
  await sequelize.sync({ alter: true });
  app.listen(process.env.PORT, () =>
    console.log(`Produto Service rodando na porta ${process.env.PORT}`)
  );
})();
