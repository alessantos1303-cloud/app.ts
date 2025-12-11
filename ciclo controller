import type { Request, Response } from 'express';
import { cicloService } from '../services/cicloService.ts';

export const CicloController = {

    /**
     * Cria um novo ciclo de desempenho.
     * Necessita dos campos: nome, data_inicio, data_fim e criado_por (ID do usuário admin).
     */
    async create(req: Request, res: Response) {
        try {
            // Nota: Em produção, o 'criado_por' deve vir do token de autenticação (user.id)
            const { nome, data_inicio, data_fim, descricao, criado_por } = req.body;

            if (!nome || !data_inicio || !data_fim || !criado_por) {
                return res.status(400).json({ error: 'Campos obrigatórios ausentes: nome, data_inicio, data_fim e criado_por.' });
            }

            const novoCiclo = await cicloService.createCiclo({ nome, data_inicio, data_fim, descricao, criado_por });
            return res.status(201).json(novoCiclo);
        } catch (error) {
            console.error('Erro ao criar ciclo:', error);
            // Mensagens de erro de validação do Service são repassadas
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            return res.status(500).json({ error: 'Erro interno ao criar ciclo de desempenho.' });
        }
    },

    /**
     * Lista todos os ciclos de desempenho.
     */
    async list(req: Request, res: Response) {
        try {
            const ciclos = await cicloService.listCiclos();
            return res.status(200).json(ciclos);
        } catch (error) {
            console.error('Erro ao listar ciclos:', error);
            return res.status(500).json({ error: 'Erro interno ao listar ciclos de desempenho.' });
        }
    },

    /**
     * Busca um ciclo pelo ID.
     */
    async get(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'ID inválido.' });
            }

            const ciclo = await cicloService.getCicloById(id);
            if (!ciclo) {
                return res.status(404).json({ error: 'Ciclo não encontrado.' });
            }

            return res.status(200).json(ciclo);
        } catch (error) {
            console.error('Erro ao buscar ciclo:', error);
            return res.status(500).json({ error: 'Erro interno ao buscar ciclo de desempenho.' });
        }
    },

    /**
     * Atualiza um ciclo existente pelo ID.
     */
    async update(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'ID inválido.' });
            }

            const updatedData = req.body;
            
            const updatedCiclo = await cicloService.updateCiclo(id, updatedData);
            return res.status(200).json(updatedCiclo);
        } catch (error) {
            console.error('Erro ao atualizar ciclo:', error);
            if (error instanceof Error) {
                 // Captura o erro de validação do Service
                return res.status(400).json({ error: error.message }); 
            }
            return res.status(500).json({ error: 'Erro interno ao atualizar ciclo de desempenho.' });
        }
    },

    /**
     * Remove um ciclo pelo ID.
     */
    async remove(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'ID inválido.' });
            }

            await cicloService.removeCiclo(id);
            // 204 No Content é a resposta padrão para remoção bem-sucedida
            return res.status(204).send(); 
        } catch (error) {
            console.error('Erro ao remover ciclo:', error);
            if (error instanceof Error && error.message.includes('não encontrado')) {
                return res.status(404).json({ error: error.message });
            }
            // Pode ser um erro 400 se o ciclo estiver em uso (FK constraint no banco)
            return res.status(500).json({ error: 'Erro interno ao remover ciclo de desempenho.' }); 
        }
    }
};