import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";

@Controller("auth")
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post("login")
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto.username, dto.password);
    }

    @Post("register")
    register(@Body() dto: RegisterDto) {
        return this.authService.register(dto.username, dto.password);
    }

    @Get("me")
    @UseGuards(JwtAuthGuard)
    getProfile(@Req() request: { user?: { sub: string; username: string; role: string } }) {
        return request.user;
    }
}
