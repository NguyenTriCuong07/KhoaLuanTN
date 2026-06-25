import { IsIn, IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateContactRequestDto {
    @IsString()
    @IsIn(["new", "processing", "responded", "completed"])
    @IsOptional()
    status?: "new" | "processing" | "responded" | "completed";

    @IsString()
    @MaxLength(3000)
    @IsOptional()
    response?: string;

    @IsString()
    @MaxLength(120)
    @IsOptional()
    handledBy?: string;
}
