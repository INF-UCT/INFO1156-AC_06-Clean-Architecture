import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import {PostCreateInput} from "@/domain/entities/post-create-input.entity";
import {Post} from "@/domain/entities/post.entity";
import {FeedPost} from "@/domain/entities/feed-post.entity";

@Injectable()
export class PrismaPostRepository implements IPostRepository {
    constructor(private readonly prisma: PrismaService) {}

    async create(data: PostCreateInput): Promise<Post> {
        const prismaPost = await this.prisma.post.create({ data })
        return this.toDomain(prismaPost)
    }

    async findAll(): Promise<any[]> {
        return this.prisma.post.findMany({
            orderBy: { createdAt: "desc" },
        })
    }

    async findById(id: string): Promise<any> {
        return this.prisma.post.findUnique({ where: { id } })
    }

    async getFeedPosts(categoryId?: string): Promise<FeedPost[]> {
        return this.prisma.post.findMany({
            where: categoryId ? { categoryId } : undefined,
            include: { comments: true, likes: true, category: true },
        })
    }
}
