export interface ICommentRepository {
    listByPostId(postId: string): Promise<any[]>
    create(postId: string, content: string, source: string): Promise<any>
}
export const ICommentRepository = 'ICommentRepository'
