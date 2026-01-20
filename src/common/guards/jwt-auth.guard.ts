// import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
// import { JwtService } from "@nestjs/jwt"
// import { Request } from "express"

// @Injectable()
// export class JwtAuthGuard implements CanActivate {
//     constructor(private readonly jwtService: JwtService) {}

//     canActivate(context: ExecutionContext): boolean {
//         const request = context.switchToHttp().getRequest<Request>()

//         if (process.env.NODE_ENV === "development") {
//             request.user = { id: "dev-user-id", email: "dev@test.com" }
//             return true
//         }
        
//         const token = this.extractTokenFromHeader(request)
//         if (!token) throw new UnauthorizedException("No token provided")

//         try {
//             const payload = this.jwtService.verify(token, {
//                 secret: process.env.JWT_SECRET
//             }) 
//             request.user = payload // attach user payload to request
//             return true
//         } catch (err) {
//             throw new UnauthorizedException("Invalid token")
//         }
//     }

//     private extractTokenFromHeader(request: Request): string | null {
//         const authHeader = request.headers.authorization
//         if (!authHeader) return null
//         const [type, token] = authHeader.split(" ")
//         return type === "Bearer" ? token : null
//     }
// }

// common/guards/jwt-auth.guard.ts
import { Injectable } from "@nestjs/common"
import { AuthGuard } from "@nestjs/passport"

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {}

