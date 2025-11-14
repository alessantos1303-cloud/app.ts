import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`[SERVER] Servidor rodando. Porta: ${PORT}`);
  console.log('Setup concluído com sucesso, Alessandra!');
});