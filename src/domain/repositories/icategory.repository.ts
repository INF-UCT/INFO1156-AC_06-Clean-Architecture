export interface ICategoryRepository {
    findAll(): Promise<any[]>
}
export const ICategoryRepository = 'ICategoryRepository'
