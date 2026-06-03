export interface IPostRepository {
    create(data: any): Promise<any>
    findAll(): Promise<any[]>
    findById(id: string): Promise<any>
    getFeedPosts(categoryId?: string): Promise<any[]>
}
export const IPostRepository = 'IPostRepository'
