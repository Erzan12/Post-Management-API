import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class PostsRepository {
    constructor(private readonly prisma: PrismaService) {}

    create(data) {
        return this.prisma.post.create({ data })
    }

    findById(id: string) {
        return this.prisma.post.findFirst({
            where: { id, deletedAt: null }
        })
    }

    publish(id: string) {
        return this.prisma.post.update({
            where: { id },
            data: {
                status: "PUBLISHED",
                publishedAt: new Date()
            }
        })
    }

    findByAuthor(authorId: string) {
        return this.prisma.post.findMany({
            where: {
            authorId,
            deletedAt: null
            },
            orderBy: {
            createdAt: "desc"
            }
        })
    }
}
