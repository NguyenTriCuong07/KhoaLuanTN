import { IsEnum, IsNotEmpty, IsString, MinLength } from "class-validator";
import { UserRole, userRoles } from "../user.roles";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    username: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsEnum(userRoles)
    role: UserRole;
}
