import { ProhibitedWord } from "@/domain/entities/prohibited-word.entity"

export interface IProhibitedWordRepository {
    findAll(): Promise<ProhibitedWord[]>
    create(word: string, category: string): Promise<ProhibitedWord>
    delete(id: string): Promise<ProhibitedWord>
}
export const IProhibitedWordRepository = 'IProhibitedWordRepository'
