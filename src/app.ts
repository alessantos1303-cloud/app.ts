

import 'dotenv/config'; 
import express, { Request, Response } from 'express';

const app = express();
app.use(express.json());

// Dados simulados para a rota /usuarios (serão substituídos pelo banco de dados depois)
const usuarios = [
  { id: 1, nome: 'Alessandra', cargo: 'Desenvolvedora' },
  { id: 2, nome: 'Carlos', cargo: 'Gerente' },
  { id: 3, nome: 'Mariana', cargo: 'Estagiária' }
];

// DADOS SIMULADOS DE CICLOS: Cole este bloco junto ao array usuarios.
const ciclos = [
  { id: 1, nome: 'Ciclo Q1 - 2025', dataInicio: '2025-01-01', dataFim: '2025-03-31' },
  { id: 2, nome: 'Ciclo Q2 - 2025', dataInicio: '2025-04-01', dataFim: '2025-06-30' }
];

// Rota inicial (Root)
app.get('/', (req: Request, res: Response) => {
  res.send('API de Ciclo de Desempenho está no ar! Ambiente em nuvem funcionando, Alessandra!');
});

// Rota GET /usuarios
app.get('/usuarios', (req: Request, res: Response) => {
  // Retorna a lista de usuários em formato JSON
  res.json(usuarios);
});

// Rota POST /usuarios
app.post('/usuarios', (req: Request, res: Response) => {
  // 1. Recebe os dados do novo usuário do corpo da requisição
  const novoUsuario = req.body;

  // 2. Valida se os campos essenciais estão presentes
  if (!novoUsuario.nome || !novoUsuario.cargo) {
    return res.status(400).json({ error: 'Nome e cargo são obrigatórios.' });
  }

  // 3. Cria um novo ID (simulando a lógica do banco de dados)
  const novoId = usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1;
  const usuarioComId = { id: novoId, ...novoUsuario };

  // 4. Adiciona o novo usuário ao array (simulando o salvamento)
  usuarios.push(usuarioComId);

  // 5. Retorna o status 201 (Created) e o novo usuário
  res.status(201).json(usuarioComId);
});
// Rota PUT /usuarios/:id (Atualizar Usuário)
app.put('/usuarios/:id', (req: Request, res: Response) => {
  // Converte o ID da URL para um número inteiro
  const idUsuario = parseInt(req.params.id);
  const dadosAtualizados = req.body;

  // 1. Encontra o índice do usuário pelo ID
  // Utilizamos findIndex para achar a posição do objeto no array
  const index = usuarios.findIndex(u => u.id === idUsuario);

  if (index === -1) {
    // Retorna erro 404 se o usuário não for encontrado
    return res.status(404).json({ error: 'Usuário não encontrado.' });
  }

  // 2. Atualiza os dados, mantendo o ID original e usando os novos dados
  usuarios[index] = { ...usuarios[index], ...dadosAtualizados };

  // 3. Retorna o usuário atualizado
  res.json(usuarios[index]);
});
// Rota DELETE /usuarios/:id (Excluir Usuário)
app.delete('/usuarios/:id', (req: Request, res: Response) => {
  // Converte o ID da URL para um número inteiro
  const idUsuario = parseInt(req.params.id);

  // 1. Encontra o índice do usuário pelo ID
  const index = usuarios.findIndex(u => u.id === idUsuario);

  if (index === -1) {
    // Retorna erro 404 se o usuário não for encontrado
    return res.status(404).json({ error: 'Usuário não encontrado.' });
  }

  // 2. Remove o usuário do array usando o índice
  usuarios.splice(index, 1);

  // 3. Retorna um status 204 (No Content) para indicar sucesso sem corpo
  res.status(204).send(); 
});
// DADOS SIMULADOS DE CICLOS: Cole este bloco junto ao array usuarios.
const ciclos = [
  { id: 1, nome: 'Ciclo Q1 - 2025', dataInicio: '2025-01-01', dataFim: '2025-03-31' },
  { id: 2, nome: 'Ciclo Q2 - 2025', dataInicio: '2025-04-01', dataFim: '2025-06-30' }
];
export default app;