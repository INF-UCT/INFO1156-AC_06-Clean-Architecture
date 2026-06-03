import { Injectable, Inject, NotFoundException, BadRequestException } from "@nestjs/common"
import { ICommentRepository } from "@/domain/repositories/icomment.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { IModerationService } from "@/domain/services/imoderation.service"
import { CreateCommentDto } from "@/presentation/dtos/posts.dtos"

@Injectable()
export class CreateCommentUseCase {
    constructor(
        @Inject(ICommentRepository)
        private readonly commentRepository: ICommentRepository,
        @Inject(IPostRepository)
        private readonly postRepository: IPostRepository,
        @Inject(IModerationService)
        private readonly moderationService: IModerationService
    ) {}

    async execute(postId: string, data: CreateCommentDto) {
        const post = await this.postRepository.findById(postId)
        if (!post) {
            throw new NotFoundException("Post no encontrado")
        }

        const moderation = await this.moderationService.moderate(data.content)
        if (!moderation.approved) {
            throw new BadRequestException(
                moderation.reason ?? "Comentario bloqueado por moderación",
            )
        }

        return this.commentRepository.create(postId, data.content, "comments-module")
    }
}
