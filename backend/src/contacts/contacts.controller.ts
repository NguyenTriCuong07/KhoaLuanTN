import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { ContactsService } from "./contacts.service";
import { CreateContactRequestDto } from "./dto/create-contact-request.dto";
import { UpdateContactRequestDto } from "./dto/update-contact-request.dto";

@Controller("public/contact-requests")
export class PublicContactsController {
    constructor(private readonly contactsService: ContactsService) { }

    @Post()
    create(@Body() dto: CreateContactRequestDto) {
        return this.contactsService.create(dto);
    }

    @Get("lookup")
    lookup(@Query("requestCode") requestCode?: string, @Query("email") email?: string) {
        return this.contactsService.lookup({ requestCode, email });
    }
}

@Controller("contact-requests")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ContactsController {
    constructor(private readonly contactsService: ContactsService) { }

    @Get()
    @Roles("admin", "manager")
    findAll(
        @Query("status") status?: string,
        @Query("requestType") requestType?: string,
        @Query("email") email?: string
    ) {
        return this.contactsService.findAll({ status, requestType, email });
    }

    @Get("me/history")
    @Roles("requester")
    findMine(@Req() request: { user?: { sub?: string; username?: string } }) {
        return this.contactsService.findMine(request.user);
    }

    @Patch(":id")
    @Roles("admin", "manager")
    update(@Param("id") id: string, @Body() dto: UpdateContactRequestDto) {
        return this.contactsService.update(id, dto);
    }
}
