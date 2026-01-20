import { ForbiddenException, Injectable } from '@nestjs/common'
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

        return this.repo.publish(postId)
    }
}
