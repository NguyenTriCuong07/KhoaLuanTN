import { Type } from "class-transformer";
import {
    IsArray,
    IsBoolean,
    IsEmail,
    IsIn,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
    ValidateNested,
} from "class-validator";

class ContactAttachmentDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    type?: string;

    @IsOptional()
    size?: number;

    @IsString()
    @IsOptional()
    dataUrl?: string;
}

export class CreateContactRequestDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    fullName: string;

    @IsString()
    @IsOptional()
    @MaxLength(80)
    createdBy?: string;

    @IsString()
    @IsOptional()
    @MaxLength(120)
    createdByUsername?: string;

    @IsString()
    @IsOptional()
    @MaxLength(40)
    identityCode?: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    phone: string;

    @IsString()
    @IsOptional()
    @MaxLength(120)
    unit?: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(160)
    subject: string;

    @IsString()
    @IsIn([
        "Đặt sân",
        "Hủy lịch đặt",
        "Phản ánh thiết bị",
        "Báo sự cố cơ sở vật chất",
        "Hỗ trợ thanh toán",
        "Góp ý dịch vụ",
        "Khác",
    ])
    requestType: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(3000)
    detail: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ContactAttachmentDto)
    @IsOptional()
    attachments?: ContactAttachmentDto[];

    @IsBoolean()
    acceptedTerms: boolean;
}
