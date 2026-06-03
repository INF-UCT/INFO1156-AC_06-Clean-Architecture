import { Injectable, Inject } from "@nestjs/common"
import { IProhibitedWordRepository } from "@/domain/ports/prohibited-word.repository"

@Injectable()
export class ManageProhibitedWordsUseCase {
    constructor(
        @Inject("IProhibitedWordRepository")
        private readonly wordRepo: IProhibitedWordRepository,
    ) {}

    async findAll() {
        return this.wordRepo.findAll()
    }

    async create(word: string, category: string) {
        return this.wordRepo.create(word, category)
    }

    async delete(id: string) {
        return this.wordRepo.delete(id)
    }
}
