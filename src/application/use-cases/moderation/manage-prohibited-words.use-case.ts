import { Injectable, Inject } from "@nestjs/common"
import { IProhibitedWordRepository } from "@/domain/repositories/iprohibited-word.repository"

@Injectable()
export class ManageProhibitedWordsUseCase {
    constructor(
        @Inject(IProhibitedWordRepository)
        private readonly wordRepository: IProhibitedWordRepository
    ) {}

    findAll() {
        return this.wordRepository.findAll()
    }

    create(word: string, category: string) {
        return this.wordRepository.create(word, category)
    }

    delete(id: string) {
        return this.wordRepository.delete(id)
    }
}
