export interface ILikeRepository {
    create(postId: string, reactionType: string, weight: number, source: string): Promise<any>
}
export const ILikeRepository = 'ILikeRepository'
