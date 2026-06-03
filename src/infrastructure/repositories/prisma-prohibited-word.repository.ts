import { Injectable } from "@nestjs/common"
import { ProhibitedWordNotFoundError } from "@/domain/errors/prohibited-word-not-found.error"
import { PrismaService } from "@/shared/prisma.service"
import { IProhibitedWordRepository } from "@/domain/repositories/iprohibited-word.repository"
import { ProhibitedWord } from "@/domain/entities/prohibited-word.entity"

@Injectable()
export class PrismaProhibitedWordRepository implements IProhibitedWordRepository {
    constructor(private readonly prisma: PrismaService) {}

    async findAll(): Promise<ProhibitedWord[]> {
        const rows = await this.prisma.prohibitedWord.findMany({
            orderBy: { createdAt: "desc" },
        })
        return rows.map((r) => new ProhibitedWord(r.id, r.word, r.category, r.createdAt))
    }

    async create(word: string, category: string): Promise<ProhibitedWord> {
        const r = await this.prisma.prohibitedWord.create({ data: { word, category } })
        return new ProhibitedWord(r.id, r.word, r.category, r.createdAt)
    }

    async delete(id: string): Promise<ProhibitedWord> {
        try {
            const r = await this.prisma.prohibitedWord.delete({ where: { id } })
            return new ProhibitedWord(r.id, r.word, r.category, r.createdAt)
        } catch (err: any) {
            if (err.code === "P2025") {
                throw new ProhibitedWordNotFoundError()
            }
            throw err
        }
    }
}
