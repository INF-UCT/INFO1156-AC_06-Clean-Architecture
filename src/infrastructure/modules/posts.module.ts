import { Module } from "@nestjs/common"
import { PostsController } from "@/presentation/controllers/posts.controller"
import { CreatePostUseCase } from "@/application/use-cases/posts/create-post.use-case"
import { FindAllPostsUseCase } from "@/application/use-cases/posts/find-all-posts.use-case"
import { GetFeedUseCase } from "@/application/use-cases/posts/get-feed.use-case"
import { PrismaPostRepository } from "@/infrastructure/repositories/prisma-post.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { PrismaModule } from "@/shared/prisma.module"
import { ModerationModule } from "./moderation.module"
import { FeedRankingStrategyFactory } from "@/application/services/feed-ranking.strategy"

@Module({
    imports: [PrismaModule, ModerationModule],
    controllers: [PostsController],
    providers: [
        {
            provide: IPostRepository,
            useClass: PrismaPostRepository,
        },
        CreatePostUseCase,
        FindAllPostsUseCase,
        GetFeedUseCase,
        FeedRankingStrategyFactory,
    ],
    exports: [IPostRepository],
})
export class PostsModule {}
