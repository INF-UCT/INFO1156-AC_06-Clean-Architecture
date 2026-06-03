import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { ICommentRepository } from "@/domain/repositories/icomment.repository"

@Injectable()
export class PrismaCommentRepository implements ICommentRepository {
    constructor(private readonly prisma: PrismaService) {}

    async listByPostId(postId: string): Promise<any[]> {
        return this.prisma.comment.findMany({
            where: { postId },
            orderBy: { createdAt: "desc" },
        })
    }

    async create(postId: string, content: string, source: string): Promise<any> {
        return this.prisma.comment.create({
            data: {
                postId,
                content,
                source,
            },
        })
    }
}
