import { Type } from "class-transformer";
import { IsDate, IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateMaintenanceDto {
    @IsMongoId()
    facilityId: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @Type(() => Date)
    @IsDate()
    startTime: Date;

    @Type(() => Date)
    @IsDate()
    endTime: Date;

    @IsString()
    @IsOptional()
    notes?: string;
}
