import { Like } from "@/domain/entities/like.entity"

export interface ILikeRepository {
    create(postId: string, reactionType: string, weight: number, source: string): Promise<Like>
}
export const ILikeRepository = 'ILikeRepository'
