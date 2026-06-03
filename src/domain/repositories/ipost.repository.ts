import { Post } from "@/domain/entities/post.entity"
import { FeedPost } from "@/domain/entities/feed-post.entity"
import { PostCreateInput } from "@/domain/entities/post-create-input.entity"

export interface IPostRepository {
    create(data: PostCreateInput): Promise<Post>
    findAll(): Promise<Post[]>
    findById(id: string): Promise<Post | null>
    getFeedPosts(categoryId?: string): Promise<FeedPost[]>
}
export const IPostRepository = 'IPostRepository'
