import { Module } from "@nestjs/common"
import { CategoriesController } from "@/presentation/controllers/categories.controller"
import { FindAllCategoriesUseCase } from "@/application/use-cases/categories/find-all-categories.use-case"
import { PrismaCategoryRepository } from "@/infrastructure/repositories/prisma-category.repository"
import { ICategoryRepository } from "@/domain/repositories/icategory.repository"
import { PrismaModule } from "@/shared/prisma.module"

@Module({
    imports: [PrismaModule],
    controllers: [CategoriesController],
    providers: [
        {
            provide: ICategoryRepository,
            useClass: PrismaCategoryRepository,
        },
        FindAllCategoriesUseCase,
    ],
})
export class CategoriesModule {}
