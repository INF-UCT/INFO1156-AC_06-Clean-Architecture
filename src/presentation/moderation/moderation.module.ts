import { Module } from "@nestjs/common"
import { ModerationController } from "./moderation.controller"
import { ManageProhibitedWordsUseCase } from "@/application/moderation/manage-prohibited-word.use-case"
import { ModerationModule as ModerationInfraModule } from "@/infrastructure/moderation/moderation.module"

@Module({
    imports: [ModerationInfraModule],
    controllers: [ModerationController],
    providers: [ManageProhibitedWordsUseCase],
})
export class ModerationPresenterModule {}
