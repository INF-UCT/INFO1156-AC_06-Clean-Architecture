import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { ILikeRepository } from "@/domain/repositories/ilike.repository"

@Injectable()
export class PrismaLikeRepository implements ILikeRepository {
    constructor(private readonly prisma: PrismaService) {}

    async create(postId: string, reactionType: string, weight: number, source: string): Promise<any> {
        return this.prisma.like.create({
            data: {
                postId,
                reactionType,
                weight,
                source,
            },
        })
    }
}
