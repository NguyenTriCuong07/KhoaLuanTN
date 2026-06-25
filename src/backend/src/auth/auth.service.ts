import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { UsersService } from "../users/users.service";

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) { }

    async validateUser(username: string, password: string) {
        const user = await this.usersService.findByUsername(username);
        if (!user || !user.isActive) {
            throw new UnauthorizedException("Tên đăng nhập hoặc mật khẩu không đúng");
        }
        const match = await bcrypt.compare(password, user.passwordHash);
        if (!match) {
            throw new UnauthorizedException("Tên đăng nhập hoặc mật khẩu không đúng");
        }
        return user;
    }

    async login(username: string, password: string) {
        const user = await this.validateUser(username, password);
        return this.createSession(user);
    }

    async register(username: string, password: string) {
        const user = await this.usersService.createUser({
            username,
            password,
            role: "requester",
        });
        return this.login(username, password);
    }

    private async createSession(user: { id?: string; _id?: unknown; username: string; role: string }) {
        const userId = user.id || String(user._id);
        const payload = { sub: userId, username: user.username, role: user.role };
        return {
            accessToken: await this.jwtService.signAsync(payload),
            user: {
                id: userId,
                username: user.username,
                role: user.role,
            },
        };
    }
}
