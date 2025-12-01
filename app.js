require('dotenv').config();
const express = require('express');
const cors = require('cors');
const supabase = require('./src/config/supabase');
const authRoutes = require('./src/routes/authRoutes');
const vehicleRoutes = require('./src/routes/vehicleRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Configuração de middlewares para JSON e CORS
app.use(express.json());
app.use(cors());

// Definição das rotas da API
app.use('/auth', authRoutes);
app.use('/vehicles', vehicleRoutes);

// Rota de verificação de saúde da API
app.get('/', async (req, res) => {
  const { error } = await supabase.from('users').select('*').limit(1);
  if (error) return res.status(500).json({ status: 'ERRO', message: error.message });
  res.json({ status: 'OK', message: 'API da Locadora rodando!' });
});

// Inicialização do servidor
app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});