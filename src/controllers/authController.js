const supabase = require('../config/supabase');

const authController = {
  // Registra um novo usuário no banco
  register: async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Faltam dados!' });

    const { data, error } = await supabase.from('users').insert([{ name, email, password }]).select();
    if (error) return res.status(400).json({ error: error.message });

    return res.status(201).json({ message: 'Criado!', user: data[0] });
  },

  // Autentica o usuário e retorna seus dados
  login: async (req, res) => {
    const { email, password } = req.body;
    const { data: users, error } = await supabase.from('users').select('*').eq('email', email);

    if (error) return res.status(500).json({ error: 'Erro interno' });
    if (!users || users.length === 0 || users[0].password !== password) return res.status(401).json({ error: 'Login inválido' });

    return res.status(200).json({ message: 'Logado!', userId: users[0].id, name: users[0].name });
  }
};

module.exports = authController;