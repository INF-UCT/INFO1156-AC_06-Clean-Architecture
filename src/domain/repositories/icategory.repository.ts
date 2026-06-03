import { Category } from "@/domain/entities/category.entity"

export interface ICategoryRepository {
    findAll(): Promise<Category[]>
}
export const ICategoryRepository = 'ICategoryRepository'
