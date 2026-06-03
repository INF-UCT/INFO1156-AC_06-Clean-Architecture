import { Injectable, Inject } from "@nestjs/common"
import { IModerationService, ModerationResult } from "@/domain/services/imoderation.service"
import { IProhibitedWordRepository } from "@/domain/repositories/iprohibited-word.repository"

const buildFuzzyRegex = (word: string) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    return new RegExp(escaped.split("").join("[^a-zA-Z0-9]*"), "gi")
}

@Injectable()
export class ModerateContentUseCase implements IModerationService {
    constructor(
        @Inject(IProhibitedWordRepository)
        private readonly wordRepository: IProhibitedWordRepository
    ) {}

    async moderate(text: string): Promise<ModerationResult> {
        const words = await this.wordRepository.findAll()

        for (const pw of words) {
            const regex = buildFuzzyRegex(pw.word)
            if (regex.test(text)) {
                return {
                    approved: false,
                    reason: `Contiene palabra prohibida: "${pw.word}"`,
                    category: pw.category,
                }
            }
        }

        return { approved: true }
    }
}
