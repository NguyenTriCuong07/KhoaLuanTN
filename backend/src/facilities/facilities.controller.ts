import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { CreateFacilityDto } from "./dto/create-facility.dto";
import { UpdateFacilityDto } from "./dto/update-facility.dto";
import { FacilitiesService } from "./facilities.service";

@Controller("facilities")
@UseGuards(JwtAuthGuard, RolesGuard)
export class FacilitiesController {
    constructor(private readonly facilitiesService: FacilitiesService) { }

    @Get()
    findAll(
        @Query("zone") zone?: string,
        @Query("status") status?: string,
        @Query("type") type?: string,
        @Query("name") name?: string
    ) {
        return this.facilitiesService.findAll({ zone, status, type, name });
    }

    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.facilitiesService.findOne(id);
    }

    @Post()
    @Roles("admin", "manager")
    create(@Body() dto: CreateFacilityDto) {
        return this.facilitiesService.create(dto);
    }

    @Patch(":id")
    @Roles("admin", "manager")
    update(@Param("id") id: string, @Body() dto: UpdateFacilityDto) {
        return this.facilitiesService.update(id, dto);
    }

    @Delete(":id")
    @Roles("admin")
    remove(@Param("id") id: string) {
        return this.facilitiesService.remove(id);
    }
}

@Controller("public/facilities")
export class PublicFacilitiesController {
    constructor(private readonly facilitiesService: FacilitiesService) { }

    @Get()
    findAll(
        @Query("zone") zone?: string,
        @Query("status") status?: string,
        @Query("type") type?: string,
        @Query("name") name?: string
    ) {
        return this.facilitiesService.findAll({
            zone,
            status: status || "active",
            type,
            name,
        });
    }

    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.facilitiesService.findOne(id);
    }
}
