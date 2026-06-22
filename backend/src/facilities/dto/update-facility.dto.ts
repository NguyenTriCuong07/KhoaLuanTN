import { IsArray, IsEnum, IsMongoId, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { FacilityStatus, facilityStatuses } from "../facility.schema";

export class UpdateFacilityDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    zone?: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsString()
    @IsOptional()
    type?: string;

    @IsNumber()
    @Min(0)
    @IsOptional()
    capacity?: number;

    @IsNumber()
    @Min(0)
    @IsOptional()
    pricePerHour?: number;

    @IsString()
    @IsOptional()
    imageUrl?: string;

    @IsEnum(facilityStatuses)
    @IsOptional()
    status?: FacilityStatus;

    @IsString()
    @IsOptional()
    courtType?: string;

    @IsMongoId()
    @IsOptional()
    parentFacilityId?: string;

    @IsArray()
    @IsMongoId({ each: true })
    @IsOptional()
    childFacilityIds?: string[];
}
