import { Injectable, Inject, BadRequestException } from "@nestjs/common"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { IModerationService } from "@/domain/services/imoderation.service"
import { CreatePostDto } from "@/presentation/dtos/posts.dtos"
import {PostCreateInput} from "@/domain/entities/post-create-input.entity";
import {Post} from "@/domain/entities/post.entity";

@Injectable()
export class CreatePostUseCase {
    constructor(
        @Inject(IPostRepository)
        private readonly postRepository: IPostRepository,
        @Inject(IModerationService)
        private readonly moderationService: IModerationService
    ) {}

    async execute(data: PostCreateInput): Promise<Post> {
        const text = `${data.title} ${data.description}`
        const moderation = await this.moderationService.moderate(text)

        if (!moderation.approved) {
            throw new BadRequestException(
                moderation.reason ?? "Post bloqueado por moderación",
            )
        }

        return await this.postRepository.create(data)
    }
}
