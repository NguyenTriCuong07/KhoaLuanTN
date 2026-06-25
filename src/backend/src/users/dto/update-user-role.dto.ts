import { IsEnum } from "class-validator";
import { UserRole, userRoles } from "../user.roles";

export class UpdateUserRoleDto {
    @IsEnum(userRoles)
    role: UserRole;
}
