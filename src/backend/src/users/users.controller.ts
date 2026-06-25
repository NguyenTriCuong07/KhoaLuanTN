import { Body, Controller, Delete, Get, Patch, Post, Param, Query, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserRoleDto } from "./dto/update-user-role.dto";
import { UpdateUserStatusDto } from "./dto/update-user-status.dto";
import { UsersService } from "./users.service";

@Controller("users")
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    @Roles("admin")
    findAll(
        @Query("role") role?: string,
        @Query("isActive") isActive?: string,
        @Query("query") query?: string
    ) {
        return this.usersService.findAll({ role, isActive, query });
    }

    @Get(":id")
    @Roles("admin")
    findOne(@Param("id") id: string) {
        return this.usersService.findOne(id);
    }

    @Post()
    @Roles("admin")
    create(@Body() dto: CreateUserDto) {
        return this.usersService.createUser(dto);
    }

    @Patch(":id/role")
    @Roles("admin")
    updateRole(@Param("id") id: string, @Body() dto: UpdateUserRoleDto) {
        return this.usersService.updateRole(id, dto);
    }

    @Patch(":id/status")
    @Roles("admin")
    updateStatus(@Param("id") id: string, @Body() dto: UpdateUserStatusDto) {
        return this.usersService.updateStatus(id, dto);
    }

    @Delete(":id")
    @Roles("admin")
    remove(@Param("id") id: string) {
        return this.usersService.remove(id);
    }
}
