const express = require(`express`);

const app = express ();

const port = 8081;

app.listen(port, ()=>{

    console.log(`Server de pedidos rodando na porta ${port}`)
} );