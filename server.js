const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json()); 

const MONGO_URI = 'mongodb+srv://Malu:root@cluster0.jrk6zru.mongodb.net/?appName=Cluster0'; 

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Conectado com sucesso ao MongoDB!'))
  .catch((erro) => console.error('❌ Erro ao conectar ao MongoDB:', erro));

const ProdutoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  preco: { type: Number, required: true },
  categoria: { type: String, required: true }
});

const Produto = mongoose.model('Produto', ProdutoSchema);

app.post('/produtos', async (req, res) => {
  try {
    const novoProduto = new Produto(req.body);
    await novoProduto.save();
    res.status(201).json(novoProduto);
  } catch (erro) {
    res.status(400).json({ mensagem: 'Erro ao cadastrar produto', erro: erro.message });
  }
});

app.get('/produtos/categoria/:categoria', async (req, res) => {
  try {
    const categoriaDefinida = req.params.categoria;
    
    const produtosEncontrados = await Produto.find({ categoria: categoriaDefinida });
    
    res.json(produtosEncontrados);
  } catch (erro) {
    res.status(500).json({ mensagem: 'Erro ao buscar produtos', erro: erro.message });
  }
});

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`🚀 Servidor rodando na porta http://localhost:${PORTA}`);
});
