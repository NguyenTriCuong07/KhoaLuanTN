import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { CreateRevenueDto } from "./dto/create-revenue.dto";
import { UpdateRevenueDto } from "./dto/update-revenue.dto";
import { RevenueService } from "./revenue.service";

@Controller("revenue")
@UseGuards(JwtAuthGuard, RolesGuard)
export class RevenueController {
    constructor(private readonly revenueService: RevenueService) { }

    @Get()
    @Roles("admin", "manager")
    findAll(
        @Query("category") category?: string,
        @Query("from") from?: string,
        @Query("to") to?: string
    ) {
        return this.revenueService.findAll({ category, from, to });
    }

    @Get("summary")
    @Roles("admin", "manager")
    getSummary(
        @Query("month") month?: string,
        @Query("from") from?: string,
        @Query("to") to?: string
    ) {
        return this.revenueService.getSummary({ month, from, to });
    }

    @Get(":id")
    @Roles("admin", "manager")
    findOne(@Param("id") id: string) {
        return this.revenueService.findOne(id);
    }

    @Post()
    @Roles("admin", "manager")
    create(@Body() dto: CreateRevenueDto) {
        return this.revenueService.create(dto);
    }

    @Patch(":id")
    @Roles("admin", "manager")
    update(@Param("id") id: string, @Body() dto: UpdateRevenueDto) {
        return this.revenueService.update(id, dto);
    }

    @Delete(":id")
    @Roles("admin")
    remove(@Param("id") id: string) {
        return this.revenueService.remove(id);
    }
}
