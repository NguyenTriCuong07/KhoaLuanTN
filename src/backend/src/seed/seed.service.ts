import { Injectable, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import * as bcrypt from "bcrypt";
import { Booking, BookingDocument } from "../bookings/booking.schema";
import { Facility, FacilityDocument } from "../facilities/facility.schema";
import { Maintenance, MaintenanceDocument } from "../maintenance/maintenance.schema";
import { Revenue, RevenueDocument } from "../revenue/revenue.schema";
import { User, UserDocument } from "../users/user.schema";

@Injectable()
export class SeedService implements OnModuleInit {
    constructor(
        @InjectModel(Facility.name) private readonly facilityModel: Model<FacilityDocument>,
        @InjectModel(Booking.name) private readonly bookingModel: Model<BookingDocument>,
        @InjectModel(Maintenance.name) private readonly maintenanceModel: Model<MaintenanceDocument>,
        @InjectModel(Revenue.name) private readonly revenueModel: Model<RevenueDocument>,
        @InjectModel(User.name) private readonly userModel: Model<UserDocument>
    ) { }

    async onModuleInit() {
        if (process.env.SEED_DEMO !== "true") {
            return;
        }

        await this.seedUsers();
        const facilities = await this.seedFacilities();
        await this.seedMaintenance(facilities);
        await this.seedBookings(facilities);
        await this.seedRevenue();
    }

    private async seedUsers() {
        const existing = await this.userModel.find({}, { username: 1 }).lean();
        const existingSet = new Set(existing.map((user) => user.username));
        const usersToCreate = [
            { username: "manager", role: "manager" as const, password: "manager123" },
            { username: "requester", role: "requester" as const, password: "requester123" },
        ].filter((item) => !existingSet.has(item.username));

        for (const user of usersToCreate) {
            const passwordHash = await bcrypt.hash(user.password, 10);
            await this.userModel.create({
                username: user.username,
                passwordHash,
                role: user.role,
                isActive: true,
            });
        }
    }

    private async seedFacilities() {
        const count = await this.facilityModel.countDocuments();
        if (count > 0) {
            return this.facilityModel.find().limit(7).exec();
        }

        const facilities = await this.facilityModel.create([
            {
                name: "Sân bóng chuyền trong nhà",
                zone: "Trong nhà",
                address: "Khu trong nhà - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Bóng chuyền",
                capacity: 24,
                pricePerHour: 250000,
                imageUrl: "volleyball-indoor",
                status: "active",
            },
            {
                name: "Sân bóng chuyền ngoài trời",
                zone: "Ngoài trời",
                address: "Khu ngoài trời - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Bóng chuyền",
                capacity: 24,
                pricePerHour: 180000,
                imageUrl: "volleyball-outdoor",
                status: "active",
            },
            {
                name: "Sân cầu lông",
                zone: "Trong nhà",
                address: "Khu cầu lông - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Cầu lông",
                capacity: 4,
                pricePerHour: 120000,
                imageUrl: "badminton",
                status: "active",
            },
            {
                name: "Sân pickleball",
                zone: "Trong nhà",
                address: "Khu pickleball - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Pickleball",
                capacity: 4,
                pricePerHour: 150000,
                imageUrl: "pickleball",
                status: "active",
            },
            {
                name: "Sân bóng rổ",
                zone: "Trong nhà",
                address: "Khu bóng rổ - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Bóng rổ",
                capacity: 20,
                pricePerHour: 300000,
                imageUrl: "basketball",
                status: "active",
            },
            {
                name: "Sân bóng đá nhân tạo 5 người",
                zone: "Ngoài trời",
                address: "Khu sân bóng đá 5 người - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Bóng đá nhân tạo",
                capacity: 10,
                pricePerHour: 350000,
                imageUrl: "football-5",
                status: "active",
                courtType: "5",
            },
            {
                name: "Sân 5B",
                zone: "Ngoài trời",
                address: "Khu sân bóng đá 5B - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Bóng đá nhân tạo",
                capacity: 10,
                pricePerHour: 350000,
                imageUrl: "football-5",
                status: "active",
                courtType: "5",
            },
            {
                name: "Sân 5C",
                zone: "Ngoài trời",
                address: "Khu sân bóng đá 5C - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Bóng đá nhân tạo",
                capacity: 10,
                pricePerHour: 350000,
                imageUrl: "football-5",
                status: "active",
                courtType: "5",
            },
            {
                name: "Sân bóng đá nhân tạo 7 người",
                zone: "Ngoài trời",
                address: "Khu sân bóng đá 7 người - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
                type: "Bóng đá nhân tạo",
                capacity: 14,
                pricePerHour: 550000,
                imageUrl: "football-7",
                status: "active",
                courtType: "7",
            },
        ]);

        const football5 = facilities.filter((facility) => facility.courtType === "5");
        const football7 = facilities.find((facility) => facility.courtType === "7");
        if (football7 && football5.length) {
            const childIds = football5.map((facility) => new Types.ObjectId(facility._id));
            await this.facilityModel.findByIdAndUpdate(football7._id, { childFacilityIds: childIds });
            await this.facilityModel.updateMany(
                { _id: { $in: childIds } },
                { parentFacilityId: new Types.ObjectId(football7._id) }
            );
        }

        return this.facilityModel.find().limit(9).exec();
    }

    private makeTime(dayOffset: number, hour: number, durationHours: number) {
        const start = new Date();
        start.setDate(start.getDate() + dayOffset);
        start.setHours(hour, 0, 0, 0);
        const end = new Date(start);
        end.setHours(end.getHours() + durationHours);
        return { start, end };
    }

    private async seedMaintenance(facilities: FacilityDocument[]) {
        const count = await this.maintenanceModel.countDocuments();
        if (count > 0 || facilities.length === 0) {
            return;
        }
        const slots = [this.makeTime(1, 9, 2), this.makeTime(3, 14, 3)];
        await this.maintenanceModel.create([
            {
                facilityId: new Types.ObjectId(facilities[0]._id),
                title: "Kiểm tra mặt sân bóng chuyền",
                startTime: slots[0].start,
                endTime: slots[0].end,
                status: "scheduled",
                notes: "Kiểm tra an toàn định kỳ.",
            },
            {
                facilityId: new Types.ObjectId(facilities[4]?._id || facilities[0]._id),
                title: "Bảo trì hệ thống chiếu sáng sân bóng rổ",
                startTime: slots[1].start,
                endTime: slots[1].end,
                status: "scheduled",
                notes: "Thay các tấm đèn LED.",
            },
        ]);
    }

    private async seedBookings(facilities: FacilityDocument[]) {
        const count = await this.bookingModel.countDocuments();
        if (count > 0 || facilities.length === 0) {
            return;
        }
        const requester = await this.userModel.findOne({ username: "requester" });
        const slots = [this.makeTime(0, 15, 2), this.makeTime(2, 8, 3), this.makeTime(4, 18, 2)];
        await this.bookingModel.create([
            {
                facilityId: new Types.ObjectId(facilities[0]._id),
                requesterName: "Khoa Giáo dục thể chất",
                purpose: "Tập bóng chuyền",
                startTime: slots[0].start,
                endTime: slots[0].end,
                status: "pending",
                createdBy: requester ? requester._id : undefined,
            },
            {
                facilityId: new Types.ObjectId(facilities[2]?._id || facilities[0]._id),
                requesterName: "Đoàn Thanh niên",
                purpose: "Giải cầu lông liên khoa",
                startTime: slots[1].start,
                endTime: slots[1].end,
                status: "approved",
                createdBy: requester ? requester._id : undefined,
            },
            {
                facilityId: new Types.ObjectId(facilities[5]?._id || facilities[0]._id),
                requesterName: "Câu lạc bộ sinh viên",
                purpose: "Đá bóng giao hữu",
                startTime: slots[2].start,
                endTime: slots[2].end,
                status: "approved",
                createdBy: requester ? requester._id : undefined,
            },
        ]);
    }

    private async seedRevenue() {
        const count = await this.revenueModel.countDocuments();
        if (count > 0) {
            return;
        }
        const now = new Date();
        await this.revenueModel.create([
            {
                category: "Cho thuê sân bóng chuyền",
                amount: 500000,
                occurredAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2),
                note: "Lịch đặt sân bóng chuyền trong nhà",
            },
            {
                category: "Cho thuê sân cầu lông",
                amount: 360000,
                occurredAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1),
                note: "Giải cầu lông liên khoa",
            },
            {
                category: "Cho thuê sân bóng đá nhân tạo",
                amount: 700000,
                occurredAt: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
                note: "Sân bóng đá nhân tạo 5 người",
            },
        ]);
    }
}
