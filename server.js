import express from "express";


const port = 8080;
const app = express();



//GET /impares/5,4,3,7,8,1,2 (Mostra no HTML somente os números ímpares)
app.get("/impares/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
  const impares = numeros.filter((numero) => numero % 2 !== 0);
  res.send(`<p>Os números ímpares são: ${impares.join(", ")}</p>`);
});


//GET /por-extenso/1 (Mostra o número por extenso na tela, se 1 mostra um, se 2 mostra dois... fazer para os números entre 0 e 10)
app.get("/por-extenso/:numero", (req, res) => {
  const numero = req.params.numero;
  let achou = false;

  (numero === "0") && (achou = true) && res.send("<p>zero</p>");
  (numero === "1") && (achou = true) && res.send("<p>um</p>");
  (numero === "2") && (achou = true) && res.send("<p>dois</p>");
  (numero === "3") && (achou = true) && res.send("<p>tres</p>");
  (numero === "4") && (achou = true) && res.send("<p>quatro</p>");
  (numero === "5") && (achou = true) && res.send("<p>cinco</p>");
  (numero === "6") && (achou = true) && res.send("<p>seis</p>");
  (numero === "7") && (achou = true) && res.send("<p>sete</p>");
  (numero === "8") && (achou = true) && res.send("<p>oito</p>");
  (numero === "9") && (achou = true) && res.send("<p>nove</p>");
  (numero === "10") && (achou = true) && res.send("<p>dez</p>");

  !achou && res.send("<p>Número não encontrado</p>");
});


//GET /somatorio/2,5,6,7,2,1 (Mostra no HTML o somatório dos números)
app.get("/somatorio/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
  const soma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
  res.send(`O somatório dos números é: ${soma}`);
});

//GET /contar-ate/5 (Mostra no HTML a contagem até o número. Se 3, mostra 1, 2, 3. Se 5, mostra 1, 2, 3, 4, 5. Precisa funcionar com qualquer número inteiro!)
app.get("/contar-ate/:numero", (req, res) => {
    const numero = req.params.numero;
    const numeros = Array.from({ length: numero }, (_, i) => i + 1);
    res.send(`<p>${numeros.join(", ")}</p>`);
});

//GET /caixa/blue/200/100 (Mostra na tela uma div da cor blue com 200 de width e 100 de height)
app.get("/caixa/:cor/:width/:height", (req, res) => {
  const cor = req.params.cor;
  const width = req.params.width;
  const height = req.params.height;
  res.send(`<div style="background-color: ${cor}; width: ${width}px; height: ${height}px;"></div>`);
});


//OBRIGATÓRIO DEIXAR ESSE NO FINAL PARA RODAR O LOCAL HOST!!
app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});