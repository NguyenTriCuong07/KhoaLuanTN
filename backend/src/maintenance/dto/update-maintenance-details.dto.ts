import { Type } from "class-transformer";
import { IsDate, IsMongoId, IsOptional, IsString } from "class-validator";

export class UpdateMaintenanceDetailsDto {
    @IsMongoId()
    @IsOptional()
    facilityId?: string;

    @IsString()
    @IsOptional()
    title?: string;

    @Type(() => Date)
    @IsDate()
    @IsOptional()
    startTime?: Date;

    @Type(() => Date)
    @IsDate()
    @IsOptional()
    endTime?: Date;

    @IsString()
    @IsOptional()
    notes?: string;
}
