import { cicloRepository, Ciclo } from '../repositories/CicloRepository.ts';

// Omitindo created_at/updated_at/id do DTO de criação
type CicloCreateDTO = Omit<Ciclo, 'id' | 'criado_por'> & { criado_por: number };

export const cicloService = {
    /**
     * Cria um novo ciclo de desempenho após validação.
     */
    async createCiclo(data: CicloCreateDTO): Promise<Ciclo> {
        // Validação de Negócio: Data de Início deve ser antes ou igual à Data de Fim
        if (new Date(data.data_inicio) > new Date(data.data_fim)) {
            throw new Error('A data de início não pode ser posterior à data de fim do ciclo.');
        }

        return cicloRepository.create(data);
    },

    /**
     * Lista todos os ciclos.
     */
    async listCiclos(): Promise<Ciclo[]> {
        return cicloRepository.list();
    },

    /**
     * Obtém um ciclo pelo ID.
     */
    async getCicloById(id: number): Promise<Ciclo | null> {
        return cicloRepository.getById(id);
    },

    /**
     * Atualiza um ciclo existente.
     */
    async updateCiclo(id: number, data: Partial<CicloCreateDTO>): Promise<Ciclo> {
        // Validação de Negócio: Se ambas as datas estiverem presentes, valida a ordem
        if (data.data_inicio && data.data_fim) {
            if (new Date(data.data_inicio) > new Date(data.data_fim)) {
                throw new Error('A data de início não pode ser posterior à data de fim.');
            }
        } else {
            // Se apenas uma data for alterada, precisamos verificar a data atual
            const currentCiclo = await cicloRepository.getById(id);
            if (!currentCiclo) {
                throw new Error('Ciclo não encontrado para atualização.');
            }
            const dataInicio = data.data_inicio || currentCiclo.data_inicio;
            const dataFim = data.data_fim || currentCiclo.data_fim;

            if (new Date(dataInicio) > new Date(dataFim)) {
                throw new Error('A alteração de datas resultaria em data de início posterior à data de fim.');
            }
        }

        const updatedCiclo = await cicloRepository.update(id, data);
        if (!updatedCiclo) {
            throw new Error('Falha ao atualizar ciclo ou ciclo não encontrado.');
        }
        return updatedCiclo;
    },

    /**
     * Remove um ciclo pelo ID.
     */
    async removeCiclo(id: number): Promise<void> {
        const success = await cicloRepository.remove(id);
        if (!success) {
            throw new Error(`Ciclo com ID ${id} não encontrado ou não pôde ser removido.`);
        }
    }
};
