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
        const feedRows = await this.postRepository.getFeedPosts(categoryId)

        const ranked = this.feedRankingFactory
            .forMode(mode)
            .rank(feedRows)

        return {
            mode,
            count: ranked.length,
            rows: ranked,
        }
    }
}
