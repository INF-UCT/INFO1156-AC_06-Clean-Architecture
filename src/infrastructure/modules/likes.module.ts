import { Module } from "@nestjs/common"
import { LikesController } from "@/presentation/controllers/likes.controller"
import { AddLikeUseCase } from "@/application/use-cases/likes/add-like.use-case"
import { PrismaLikeRepository } from "@/infrastructure/repositories/prisma-like.repository"
import { ILikeRepository } from "@/domain/repositories/ilike.repository"
import { PrismaModule } from "@/shared/prisma.module"
import { PostsModule } from "./posts.module"

@Module({
    imports: [PrismaModule, PostsModule],
    controllers: [LikesController],
    providers: [
        {
            provide: ILikeRepository,
            useClass: PrismaLikeRepository,
        },
        AddLikeUseCase,
    ],
})
export class LikesModule {}
