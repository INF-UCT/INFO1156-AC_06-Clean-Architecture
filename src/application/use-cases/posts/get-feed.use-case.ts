import { Injectable, Inject } from "@nestjs/common"
import { IPostRepository } from "@/domain/repositories/ipost.repository"
import { FeedRankingStrategyFactory } from "@/application/services/feed-ranking.strategy"

@Injectable()
export class GetFeedUseCase {
    constructor(
        @Inject(IPostRepository)
        private readonly postRepository: IPostRepository,
        private readonly feedRankingFactory: FeedRankingStrategyFactory
    ) {}

    async execute(mode: string, categoryId?: string) {
        const feedPosts = await this.postRepository.getFeedPosts(categoryId)
        
        const mappedPosts = feedPosts.map((post: any) => ({
            id: post.id,
            title: post.title,
            description: post.description,
            imageUrl: post.imageUrl,
            categoryId: post.categoryId,
            category: post.category?.name ?? null,
            createdAt: post.createdAt,
            updatedAt: post.updatedAt,
            likesCount: post.likes.reduce((sum: number, l: any) => sum + l.weight, 0),
            commentsCount: post.comments.length,
            relevanceScore: 0,
        }))

        const rankedPosts = this.feedRankingFactory
            .forMode(mode)
            .rank(mappedPosts)

        return {
            mode,
            count: rankedPosts.length,
            rows: rankedPosts,
        }
    }
}
