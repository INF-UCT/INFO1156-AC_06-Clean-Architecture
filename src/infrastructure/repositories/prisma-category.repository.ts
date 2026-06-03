import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { ICategoryRepository } from "@/domain/repositories/icategory.repository"
import { Category } from "@/domain/entities/category.entity"

@Injectable()
export class PrismaCategoryRepository implements ICategoryRepository {
    constructor(private readonly prisma: PrismaService) {}

    async findAll(): Promise<Category[]> {
        const rows = await this.prisma.category.findMany({ orderBy: { name: "asc" } })
        return rows.map((r) => new Category(r.id, r.name, r.slug))
    }
}
