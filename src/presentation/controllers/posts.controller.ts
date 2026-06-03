import { Body, Controller, Get, Post, Query } from "@nestjs/common"
import { CreatePostDto, FeedQueryDto } from "@/presentation/dtos/posts.dtos"
import { CreatePostUseCase } from "@/application/use-cases/posts/create-post.use-case"
import { FindAllPostsUseCase } from "@/application/use-cases/posts/find-all-posts.use-case"
import { GetFeedUseCase } from "@/application/use-cases/posts/get-feed.use-case"
import {PostCreateInput} from "@/domain/entities/post-create-input.entity";

@Controller("api/posts")
export class PostsController {
    constructor(
        private readonly createPostUseCase: CreatePostUseCase,
        private readonly findAllPostsUseCase: FindAllPostsUseCase,
        private readonly getFeedUseCase: GetFeedUseCase
    ) {}

    @Post()
    async create(@Body() body: CreatePostDto) {
        const input = new PostCreateInput(body.title, body.description, body.imageUrl, body.categoryId)
        const created = await this.createPostUseCase.execute(input)

        return {
            ok: true,
            payload: created,
        }
    }

    @Get()
    async findAll() {
        const posts = await this.findAllPostsUseCase.execute()

        return {
            total: posts.length,
            items: posts,
        }
    }

    @Get("feed")
    async getFeed(@Query() query: FeedQueryDto) {
        const mode = query.mode ?? "latest"
        return this.getFeedUseCase.execute(mode, query.categoryId)
    }
}
