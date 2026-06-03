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

    async findAll(): Promise<Post[]> {
        const prismaPosts = await this.prisma.post.findMany({
            orderBy: { createdAt: "desc" },
        })
        return prismaPosts.map((p) => this.toDomain(p))
    }

    async findById(id: string): Promise<Post | null> {
        const prismaPost = await this.prisma.post.findUnique({ where: { id } })
        return prismaPost ? this.toDomain(prismaPost) : null
    }

    async getFeedPosts(categoryId?: string): Promise<FeedPost[]> {
        const prismaPosts = await this.prisma.post.findMany({
            where: categoryId ? { categoryId } : undefined,
            include: { comments: true, likes: true, category: true },
        })
        return prismaPosts.map((p) => this.toFeedPost(p))
    }

    private toDomain(prismaPost: any): Post {
        return new Post(
            prismaPost.id,
            prismaPost.title,
            prismaPost.description,
            prismaPost.imageUrl,
            prismaPost.categoryId ?? null,
            prismaPost.createdAt,
            prismaPost.updatedAt,
            0,
            0,
        )
    }

    private toFeedPost(p: any): FeedPost {
        return new FeedPost(
            p.id,
            p.title,
            p.description,
            p.imageUrl,
            p.categoryId ?? null,
            p.category?.name ?? null,
            p.createdAt,
            p.updatedAt,
            p.likes.reduce((sum: number, l: any) => sum + l.weight, 0),
            p.comments.length,
            0,
        )
    }
}
