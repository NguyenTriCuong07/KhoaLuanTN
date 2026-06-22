import { ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

export class JwtAuthGuard extends AuthGuard("jwt") {
    handleRequest<TUser = unknown>(
        err: unknown,
        user: TUser,
        _info: unknown,
        _context: ExecutionContext
    ): TUser {
        if (err || !user) {
            throw new UnauthorizedException("Bạn cần đăng nhập để thực hiện thao tác này");
        }
        return user;
    }
}
