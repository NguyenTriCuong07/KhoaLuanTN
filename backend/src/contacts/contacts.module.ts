import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ContactRequest, ContactRequestSchema } from "./contact-request.schema";
import { ContactsController, PublicContactsController } from "./contacts.controller";
import { ContactsService } from "./contacts.service";

@Module({
    imports: [MongooseModule.forFeature([{ name: ContactRequest.name, schema: ContactRequestSchema }])],
    controllers: [ContactsController, PublicContactsController],
    providers: [ContactsService],
})
export class ContactsModule { }
