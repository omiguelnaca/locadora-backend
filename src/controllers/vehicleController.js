const supabase = require('../config/supabase');

const vehicleController = {
  // Lista todos os veículos ordenados por data
  getAll: async (req, res) => {
    const { data, error } = await supabase.from('vehicles').select('*').order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  },

  // Cria um novo veículo no banco
  create: async (req, res) => {
    const { marca, modelo, ano, placa, cor, diaria, user_id } = req.body;
    if (!marca || !modelo || !placa || !diaria) return res.status(400).json({ error: 'Dados obrigatórios faltando.' });

    const { data, error } = await supabase.from('vehicles').insert([{ marca, modelo, ano, placa, cor, diaria, user_id }]).select();
    if (error) return res.status(400).json({ error: error.message });
    return res.status(201).json({ message: 'Criado!', vehicle: data[0] });
  },

  // Atualiza dados ou status de um veículo
  update: async (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const { data, error } = await supabase.from('vehicles').update(updates).eq('id', id).select();

    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json({ message: 'Atualizado!', vehicle: data[0] });
  },

  // Remove um veículo pelo ID
  delete: async (req, res) => {
    const { id } = req.params;
    const { error } = await supabase.from('vehicles').delete().eq('id', id);
    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json({ message: 'Deletado.' });
  }
};

module.exports = vehicleController;