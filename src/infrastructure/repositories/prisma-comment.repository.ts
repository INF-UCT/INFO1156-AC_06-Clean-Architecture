import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { ICommentRepository } from "@/domain/repositories/icomment.repository"
import { Comment } from "@/domain/entities/comment.entity"

@Injectable()
export class PrismaCommentRepository implements ICommentRepository {
    constructor(private readonly prisma: PrismaService) {}

    async listByPostId(postId: string): Promise<Comment[]> {
        const rows = await this.prisma.comment.findMany({
            where: { postId },
            orderBy: { createdAt: "desc" },
        })
        return rows.map((r) => this.toDomain(r))
    }

    async create(postId: string, content: string, source: string): Promise<Comment> {
        const prismaComment = await this.prisma.comment.create({
            data: { postId, content, source },
        })
        return this.toDomain(prismaComment)
    }

    private toDomain(r: any): Comment {
        return new Comment(r.id, r.postId, r.content, r.source, r.createdAt, r.updatedAt)
    }
}
