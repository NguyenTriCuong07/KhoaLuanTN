import { IsEnum, IsOptional, IsString } from "class-validator";
import { maintenanceStatuses, MaintenanceStatus } from "../maintenance.schema";

export class UpdateMaintenanceDto {
    @IsEnum(maintenanceStatuses)
    status: MaintenanceStatus;

    @IsString()
    @IsOptional()
    notes?: string;
}
