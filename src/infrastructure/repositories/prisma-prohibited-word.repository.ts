import { Injectable, NotFoundException } from "@nestjs/common"
import { PrismaService } from "@/shared/prisma.service"
import { IProhibitedWordRepository } from "@/domain/repositories/iprohibited-word.repository"

@Injectable()
export class PrismaProhibitedWordRepository implements IProhibitedWordRepository {
    constructor(private readonly prisma: PrismaService) {}

    async findAll(): Promise<any[]> {
        return this.prisma.prohibitedWord.findMany({
            orderBy: { createdAt: "desc" },
        })
    }

    async create(word: string, category: string): Promise<any> {
        return this.prisma.prohibitedWord.create({ data: { word, category } })
    }

    async delete(id: string): Promise<any> {
        try {
            return await this.prisma.prohibitedWord.delete({ where: { id } })
        } catch (err: any) {
            if (err.code === "P2025") {
                throw new NotFoundException("Palabra prohibida no encontrada")
            }
            throw err
        }
    }
}
