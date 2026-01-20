import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from "bcrypt"
import { UsersService } from 'src/users/users.service'

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}

    async register(email: string, password: string) {
        const user = await this.usersService.create(email, password)
        return this.signToken(user.id, user.email)
    }

    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email)
        if (!user) throw new UnauthorizedException()

        const match = await bcrypt.compare(password, user.password)
        if (!match) throw new UnauthorizedException()

        return this.signToken(user.id, user.email)
    }

    private signToken(userId: string, email: string) {
        return {
            access_token: this.jwtService.sign({
                id: userId,
                email
            })
        }
    }
}
