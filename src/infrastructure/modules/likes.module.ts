import { Module } from "@nestjs/common"
import { LikesController } from "@/presentation/controllers/likes.controller"
import { AddLikeUseCase } from "@/application/use-cases/likes/add-like.use-case"
import { PrismaLikeRepository } from "@/infrastructure/repositories/prisma-like.repository"
import { ILikeRepository } from "@/domain/repositories/ilike.repository"
import { PrismaPostRepository } from "@/infrastructure/repositories/prisma-post.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { PrismaModule } from "@/shared/prisma.module"

@Module({
    imports: [PrismaModule],
    controllers: [LikesController],
    providers: [
        {
            provide: ILikeRepository,
            useClass: PrismaLikeRepository,
        },
        {
            provide: IPostRepository,
            useClass: PrismaPostRepository,
        },
        AddLikeUseCase,
    ],
})
export class LikesModule {}
