const express = require('express'); 
const app = express(); 
const productRoutes = require('./routes/productRoutes'); // Nome ajustado para o novo arquivo

app.use(express.static('public')); 
app.use(express.json()); 

// Rota base para produtos
app.use('/produtos', productRoutes);  
 
app.listen(3000, () => { 
    console.log('Servidor rodando em http://localhost:3000'); 
});