import { Router } from 'express';
import { CicloController } from '../controlers/CicloController.ts';

const router = Router();

// Rotas Administrativas para Ciclos de Desempenho

// POST /api/ciclos: Cria um novo ciclo
router.post('/', CicloController.create);

// GET /api/ciclos: Lista todos os ciclos
router.get('/', CicloController.list);

// GET /api/ciclos/:id: Busca um ciclo específico
router.get('/:id', CicloController.get);

// PUT /api/ciclos/:id: Atualiza um ciclo existente
router.put('/:id', CicloController.update);

// DELETE /api/ciclos/:id: Remove um ciclo
router.delete('/:id', CicloController.remove);

export default router;