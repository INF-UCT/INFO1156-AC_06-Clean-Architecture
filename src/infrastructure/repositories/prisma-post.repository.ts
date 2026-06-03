import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { IPostRepository } from "@/domain/repositories/ipost.repository"

@Injectable()
export class PrismaPostRepository implements IPostRepository {
    constructor(private readonly prisma: PrismaService) {}

    async create(data: any): Promise<any> {
        return this.prisma.post.create({ data })
    }

    async findAll(): Promise<any[]> {
        return this.prisma.post.findMany({
            orderBy: { createdAt: "desc" },
        })
    }

    async findById(id: string): Promise<any> {
        return this.prisma.post.findUnique({ where: { id } })
    }

    async getFeedPosts(categoryId?: string): Promise<any[]> {
        return this.prisma.post.findMany({
            where: categoryId ? { categoryId } : undefined,
            include: { comments: true, likes: true, category: true },
        })
    }
}
