import { ForbiddenException, Injectable, BadRequestException } from '@nestjs/common'
import { PostsRepository } from './posts.repository'
import { CreatePostDto } from './dto/create-post.dto'
import slugify from "../common/utils/slugify"

@Injectable()
export class PostsService {
    constructor(private readonly repo: PostsRepository) {}

    async create(authorId: string, dto: CreatePostDto) {
        return this.repo.create({
            ...dto,
            slug: slugify(dto.title),
            authorId
        })
    }

    async publish(postId: string, userId: string) {
        const post = await this.repo.findById(postId)

        if (!post || post.authorId !== userId) {
            throw new ForbiddenException()
        }

        if (post.status === "PUBLISHED") {
            throw new BadRequestException("Post already published")
        }

        if (post.status !== "DRAFT") {
            throw new BadRequestException("Invalid state transition")
        }

        return this.repo.publish(postId)
    }

    async findById(postId: string) {
        const post = await this.repo.findById(postId)

        if (!post) {
            throw new BadRequestException("Post does not exist")
        }
        
        return this.repo.findById(postId)
    }

    async findByAuthor(authorId: string) {
        const posts = await this.repo.findByAuthor(authorId)

        // Optional — you can even remove this
        if (posts.length === 0) {
            return []
        }

        return posts
    }
}
