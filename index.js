import express from 'express';

import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';

const app = express();

app.use(express.json());

// Registrar rutas
app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en puerto ${PORT}`);
});