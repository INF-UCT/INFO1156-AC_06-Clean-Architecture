import { Module } from "@nestjs/common"
import { ModerationController } from "@/presentation/controllers/moderation.controller"
import { ModerateContentUseCase } from "@/application/use-cases/moderation/moderate-content.use-case"
import { ManageProhibitedWordsUseCase } from "@/application/use-cases/moderation/manage-prohibited-words.use-case"
import { PrismaProhibitedWordRepository } from "@/infrastructure/repositories/prisma-prohibited-word.repository"
import { IModerationService } from "@/domain/services/imoderation.service"
import { IProhibitedWordRepository } from "@/domain/repositories/iprohibited-word.repository"
import { PrismaModule } from "@/shared/prisma.module"

@Module({
    imports: [PrismaModule],
    controllers: [ModerationController],
    providers: [
        {
            provide: IProhibitedWordRepository,
            useClass: PrismaProhibitedWordRepository,
        },
        {
            provide: IModerationService,
            useClass: ModerateContentUseCase,
        },
        ManageProhibitedWordsUseCase,
    ],
    exports: [IModerationService],
})
export class ModerationModule {}
