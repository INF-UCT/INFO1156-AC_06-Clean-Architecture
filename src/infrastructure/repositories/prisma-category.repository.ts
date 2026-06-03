import { Injectable } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { ICategoryRepository } from "@/domain/repositories/icategory.repository"

@Injectable()
export class PrismaCategoryRepository implements ICategoryRepository {
    constructor(private readonly prisma: PrismaService) {}

    async findAll(): Promise<any[]> {
        return this.prisma.category.findMany({ orderBy: { name: "asc" } })
    }
}
