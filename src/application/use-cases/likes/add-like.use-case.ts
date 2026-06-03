import { Injectable, Inject, NotFoundException, BadRequestException } from "@nestjs/common"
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
            throw new NotFoundException("Post no encontrado")
        }

        const weight = data.weight ?? 1
        if (weight < 1) {
            throw new BadRequestException("El peso debe ser al menos 1")
        }

        return this.likeRepository.create(postId, data.reactionType ?? "like", weight, "likes-module")
    }
}
