const express = require(`express`);

const app = express ();

const port = 8081;

app.listen(port, ()=>{

    console.log(`Server de produtos rodando na porta ${port}`)
} );