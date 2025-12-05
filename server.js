const express = require('express');
require('dotenv').config();
const app = express();

app.use(express.json());

// Rota de teste
app.get('/', (req, res) => {
  res.send('Servidor funcionando!');
});

// Rota de clientes
const clientesRouter = require('./routes/clientes');
app.use('/clientes', clientesRouter);

// Rota de pedido
const pedidoRouter = require('./routes/pedidos');
app.use('/pedidos', pedidoRouter);

// Rota de pagamento
const pagamentosRouter = require('./routes/pagamentos');
app.use('/pagamentos', pagamentosRouter);

//Rota de produto 
const produtoRouter = require('./routes/produto');
app.use('/produtos', produtoRouter);

//Rota de Fornecedor
const fornecedorRoutes = require('./routes/fornecedor');
app.use('/fornecedor', fornecedorRoutes);

// Inicia o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});