export interface IProhibitedWordRepository {
    findAll(): Promise<any[]>
    create(word: string, category: string): Promise<any>
    delete(id: string): Promise<any>
}
export const IProhibitedWordRepository = 'IProhibitedWordRepository'
