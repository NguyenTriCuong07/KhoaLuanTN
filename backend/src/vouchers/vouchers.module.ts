import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Voucher, VoucherSchema } from "./voucher.schema";
import { PublicVouchersController, VouchersController } from "./vouchers.controller";
import { VouchersService } from "./vouchers.service";

@Module({
    imports: [MongooseModule.forFeature([{ name: Voucher.name, schema: VoucherSchema }])],
    controllers: [VouchersController, PublicVouchersController],
    providers: [VouchersService],
})
export class VouchersModule { }
