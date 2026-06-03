import { Comment } from "@/domain/entities/comment.entity"

export interface ICommentRepository {
    listByPostId(postId: string): Promise<Comment[]>
    create(postId: string, content: string, source: string): Promise<Comment>
}
export const ICommentRepository = 'ICommentRepository'
