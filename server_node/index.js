const express = require('express');
const app = express();
const cors = require('cors');
const port = 3000

app.use(express.json())

app.use(cors({
  origin: "http://localhost:5173"
})) 

app.get('/', (req, res) => {
  res.send('Olá')
})

app.post('/translate', async (req, res) => {

  const textEng = req.body["text"]

  const textPtBr = await translate(textEng)

  res.json({ text: textPtBr });
})

app.listen(port, () =>{
  console.log(`Servidor rodando na porta ${port}`);
})