import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { ILikeRepository } from "@/domain/repositories/ilike.repository"
import { Like } from "@/domain/entities/like.entity"

@Injectable()
export class PrismaLikeRepository implements ILikeRepository {
    constructor(private readonly prisma: PrismaService) {}

    async create(postId: string, reactionType: string, weight: number, source: string): Promise<Like> {
        const prismaLike = await this.prisma.like.create({
            data: { postId, reactionType, weight, source },
        })
        return new Like(prismaLike.id, prismaLike.postId, prismaLike.reactionType, prismaLike.weight, prismaLike.source, prismaLike.createdAt)
    }
}
