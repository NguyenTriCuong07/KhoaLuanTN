import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { CreateMaintenanceDto } from "./dto/create-maintenance.dto";
import { UpdateMaintenanceDetailsDto } from "./dto/update-maintenance-details.dto";
import { UpdateMaintenanceDto } from "./dto/update-maintenance.dto";
import { MaintenanceService } from "./maintenance.service";

@Controller("maintenance")
@UseGuards(JwtAuthGuard, RolesGuard)
export class MaintenanceController {
    constructor(private readonly maintenanceService: MaintenanceService) { }

    @Get()
    findAll(
        @Query("status") status?: string,
        @Query("facilityId") facilityId?: string,
        @Query("from") from?: string,
        @Query("to") to?: string
    ) {
        return this.maintenanceService.findAll({ status, facilityId, from, to });
    }

    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.maintenanceService.findOne(id);
    }

    @Post()
    @Roles("admin", "manager")
    create(@Body() dto: CreateMaintenanceDto) {
        return this.maintenanceService.create(dto);
    }

    @Patch(":id/status")
    @Roles("admin", "manager")
    updateStatus(@Param("id") id: string, @Body() dto: UpdateMaintenanceDto) {
        return this.maintenanceService.updateStatus(id, dto);
    }

    @Patch(":id")
    @Roles("admin", "manager")
    updateDetails(@Param("id") id: string, @Body() dto: UpdateMaintenanceDetailsDto) {
        return this.maintenanceService.updateDetails(id, dto);
    }

    @Delete(":id")
    @Roles("admin")
    remove(@Param("id") id: string) {
        return this.maintenanceService.remove(id);
    }
}
