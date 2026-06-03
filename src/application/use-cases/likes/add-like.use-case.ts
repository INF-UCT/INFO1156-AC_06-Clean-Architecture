import { Injectable, Inject } from "@nestjs/common"
import { PostNotFoundError } from "@/domain/errors/post-not-found.error"
import { InvalidLikeWeightError } from "@/domain/errors/invalid-like-weight.error"
import { ILikeRepository } from "@/domain/repositories/ilike.repository"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { AddLikeDto } from "@/presentation/dtos/posts.dtos"

@Injectable()
export class AddLikeUseCase {
    constructor(
        @Inject(ILikeRepository)
        private readonly likeRepository: ILikeRepository,
        @Inject(IPostRepository)
        private readonly postRepository: IPostRepository
    ) {}

    async execute(postId: string, data: AddLikeDto) {
        const post = await this.postRepository.findById(postId)
        if (!post) {
            throw new PostNotFoundError()
        }

        const weight = data.weight ?? 1
        if (weight < 1) {
            throw new InvalidLikeWeightError()
        }

        return this.likeRepository.create(postId, data.reactionType ?? "like", weight, "likes-module")
    }
}
