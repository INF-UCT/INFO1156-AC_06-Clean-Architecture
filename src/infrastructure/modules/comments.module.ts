import { Module } from "@nestjs/common"
import { CommentsController } from "@/presentation/controllers/comments.controller"
import { ListCommentsUseCase } from "@/application/use-cases/comments/list-comments.use-case"
import { CreateCommentUseCase } from "@/application/use-cases/comments/create-comment.use-case"
import { PrismaCommentRepository } from "@/infrastructure/repositories/prisma-comment.repository"
import { ICommentRepository } from "@/domain/repositories/icomment.repository"
import { PrismaPostRepository } from "@/infrastructure/repositories/prisma-post.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { PrismaModule } from "@/shared/prisma.module"
import { ModerationModule } from "./moderation.module"

@Module({
    imports: [PrismaModule, ModerationModule],
    controllers: [CommentsController],
    providers: [
        {
            provide: ICommentRepository,
            useClass: PrismaCommentRepository,
        },
        {
            provide: IPostRepository,
            useClass: PrismaPostRepository,
        },
        ListCommentsUseCase,
        CreateCommentUseCase,
    ],
})
export class CommentsModule {}
