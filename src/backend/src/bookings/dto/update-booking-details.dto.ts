import { Type } from "class-transformer";
import { IsDate, IsMongoId, IsOptional, IsString } from "class-validator";

export class UpdateBookingDetailsDto {
    @IsMongoId()
    @IsOptional()
    facilityId?: string;

    @IsString()
    @IsOptional()
    requesterName?: string;

    @IsString()
    @IsOptional()
    purpose?: string;

    @IsString()
    @IsOptional()
    courtName?: string;

    @IsString()
    @IsOptional()
    requestType?: string;

    @IsString()
    @IsOptional()
    phone?: string;

    @IsString()
    @IsOptional()
    email?: string;

    @IsString()
    @IsOptional()
    paymentMethod?: string;

    @IsString()
    @IsOptional()
    promoCode?: string;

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
