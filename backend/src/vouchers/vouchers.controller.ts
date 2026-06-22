import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { CreateVoucherDto } from "./dto/create-voucher.dto";
import { UpdateVoucherDto } from "./dto/update-voucher.dto";
import { VouchersService } from "./vouchers.service";

@Controller("public/vouchers")
export class PublicVouchersController {
    constructor(private readonly vouchersService: VouchersService) { }

    @Get("validate")
    validate(@Query("code") code: string, @Query("date") date?: string) {
        return this.vouchersService.validate(code, date);
    }
}

@Controller("vouchers")
@UseGuards(JwtAuthGuard, RolesGuard)
export class VouchersController {
    constructor(private readonly vouchersService: VouchersService) { }

    @Get()
    @Roles("admin")
    findAll(@Query("status") status?: string, @Query("code") code?: string) {
        return this.vouchersService.findAll({ status, code });
    }

    @Post()
    @Roles("admin")
    create(@Body() dto: CreateVoucherDto) {
        return this.vouchersService.create(dto);
    }

    @Patch(":id")
    @Roles("admin")
    update(@Param("id") id: string, @Body() dto: UpdateVoucherDto) {
        return this.vouchersService.update(id, dto);
    }

    @Delete(":id")
    @Roles("admin")
    remove(@Param("id") id: string) {
        return this.vouchersService.remove(id);
    }
}
