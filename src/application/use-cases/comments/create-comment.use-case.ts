import { Injectable, Inject } from "@nestjs/common"
import { PostNotFoundError } from "@/domain/errors/post-not-found.error"
import { ModerationRejectedError } from "@/domain/errors/moderation-rejected.error"
import { ICommentRepository } from "@/domain/repositories/icomment.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { IModerationService } from "@/domain/services/imoderation.service"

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

    async execute(postId: string, content: string) {
        const post = await this.postRepository.findById(postId)
        if (!post) {
            throw new PostNotFoundError()
        }

        const moderation = await this.moderationService.moderate(content)
        if (!moderation.approved) {
            throw new ModerationRejectedError(
                moderation.reason ?? "Comentario bloqueado por moderación",
            )
        }

        return this.commentRepository.create(postId, content, "comments-module")
    }
}
