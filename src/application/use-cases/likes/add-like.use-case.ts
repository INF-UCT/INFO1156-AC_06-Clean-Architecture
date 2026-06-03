import { Injectable, Inject } from "@nestjs/common"
import { PostNotFoundError } from "@/domain/errors/post-not-found.error"
import { InvalidLikeWeightError } from "@/domain/errors/invalid-like-weight.error"
import { ILikeRepository } from "@/domain/repositories/ilike.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"

@Injectable()
export class AddLikeUseCase {
    constructor(
        @Inject(ILikeRepository)
        private readonly likeRepository: ILikeRepository,
        @Inject(IPostRepository)
        private readonly postRepository: IPostRepository
    ) {}

    async execute(postId: string, reactionType: string | undefined, weight: number | undefined) {
        const post = await this.postRepository.findById(postId)
        if (!post) {
            throw new PostNotFoundError()
        }

        const finalWeight = weight ?? 1
        if (finalWeight < 1) {
            throw new InvalidLikeWeightError()
        }

        return this.likeRepository.create(postId, reactionType ?? "like", finalWeight, "likes-module")
    }
}
