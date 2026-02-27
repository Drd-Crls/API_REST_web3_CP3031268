import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import pedidoRoutes from './routes/pedido.routes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use('/pedidos', pedidoRoutes);

(async () => {
  await sequelize.sync({ alter: true });
  app.listen(process.env.PORT, () =>
    console.log(`Pedido Service rodando na porta ${process.env.PORT}`)
  );
})();
