import { Injectable, Inject } from "@nestjs/common"
import { PostNotFoundError } from "@/domain/errors/post-not-found.error"
import { ICommentRepository } from "@/domain/repositories/icomment.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"

@Injectable()
export class ListCommentsUseCase {
    constructor(
        @Inject(ICommentRepository)
        private readonly commentRepository: ICommentRepository,
        @Inject(IPostRepository)
        private readonly postRepository: IPostRepository
    ) {}

    async execute(postId: string) {
        const post = await this.postRepository.findById(postId)
        if (!post) {
            throw new PostNotFoundError()
        }

        const comments = await this.commentRepository.listByPostId(postId)

        return {
            total_comments: comments.length,
            comments,
        }
    }
}
