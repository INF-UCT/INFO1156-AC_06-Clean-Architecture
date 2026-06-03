import { Module } from "@nestjs/common"
import { CategoriesModule } from "@/infrastructure/modules/categories.module"
import { CommentsModule } from "@/infrastructure/modules/comments.module"
import { LikesModule } from "@/infrastructure/modules/likes.module"
import { ModerationModule } from "@/infrastructure/modules/moderation.module"
import { PostsModule } from "@/infrastructure/modules/posts.module"
import { PrismaModule } from "@/shared/prisma.module"

@Module({
    imports: [
        PrismaModule,
        CategoriesModule,
        PostsModule,
        CommentsModule,
        LikesModule,
        ModerationModule,
    ],
})
export class AppModule {}
