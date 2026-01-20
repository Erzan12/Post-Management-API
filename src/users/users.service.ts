import { Injectable } from '@nestjs/common'
import * as bcrypt from "bcrypt"
import { UsersRepository } from './users.repository'

@Injectable()
export class UsersService {
    constructor(private repo: UsersRepository) {}

    async create(email: string, password: string) {
        const hashed = await bcrypt.hash(password, 10)
        return this.repo.create({
            email,
            password: hashed
        })
    }

    findByEmail(email: string) {
        return this.repo.findByEmail(email)
    }

    findById(id: string) {
        return this.repo.findById(id)
    }
} 
