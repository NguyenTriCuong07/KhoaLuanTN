import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { CreateMaintenanceDto } from "./dto/create-maintenance.dto";
import { UpdateMaintenanceDetailsDto } from "./dto/update-maintenance-details.dto";
import { UpdateMaintenanceDto } from "./dto/update-maintenance.dto";
import { Maintenance, MaintenanceDocument } from "./maintenance.schema";
import { Booking, BookingDocument } from "../bookings/booking.schema";

@Injectable()
export class MaintenanceService {
    constructor(
        @InjectModel(Maintenance.name) private readonly maintenanceModel: Model<MaintenanceDocument>,
        @InjectModel(Booking.name) private readonly bookingModel: Model<BookingDocument>
    ) { }

    private async ensureNoBookingConflict(
        facilityId: string,
        startTime: Date,
        endTime: Date,
        excludeMaintenanceId?: string
    ) {
        const bookingConflict = await this.bookingModel.findOne({
            facilityId: new Types.ObjectId(facilityId),
            status: { $in: ["pending", "approved"] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
        });
        if (bookingConflict) {
            throw new BadRequestException("Lịch bảo trì trùng với yêu cầu đặt lịch");
        }

        const maintenanceFilter: Record<string, unknown> = {
            facilityId: new Types.ObjectId(facilityId),
            status: { $in: ["scheduled", "in_progress"] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
        };
        if (excludeMaintenanceId) {
            maintenanceFilter._id = { $ne: new Types.ObjectId(excludeMaintenanceId) };
        }
        const maintenanceConflict = await this.maintenanceModel.findOne(maintenanceFilter);
        if (maintenanceConflict) {
            throw new BadRequestException("Khung bảo trì trùng với lịch khác");
        }
    }

    async create(dto: CreateMaintenanceDto) {
        if (dto.startTime >= dto.endTime) {
            throw new BadRequestException("Thời gian kết thúc phải sau thời gian bắt đầu");
        }
        await this.ensureNoBookingConflict(dto.facilityId, dto.startTime, dto.endTime);
        return this.maintenanceModel.create({
            ...dto,
            facilityId: new Types.ObjectId(dto.facilityId),
        });
    }

    async findAll(filters: { status?: string; facilityId?: string; from?: string; to?: string }) {
        const filter: Record<string, unknown> = {};
        if (filters.status) {
            filter.status = filters.status;
        }
        if (filters.facilityId) {
            filter.facilityId = new Types.ObjectId(filters.facilityId);
        }
        if (filters.from || filters.to) {
            const fromDate = filters.from ? new Date(filters.from) : undefined;
            const toDate = filters.to ? new Date(filters.to) : undefined;
            if (fromDate) {
                filter.endTime = { ...(filter.endTime as object), $gt: fromDate };
            }
            if (toDate) {
                filter.startTime = { ...(filter.startTime as object), $lt: toDate };
            }
        }
        return this.maintenanceModel.find(filter).sort({ startTime: 1 });
    }

    async findOne(id: string) {
        const item = await this.maintenanceModel.findById(id);
        if (!item) {
            throw new NotFoundException("Không tìm thấy bản ghi bảo trì");
        }
        return item;
    }

    async updateDetails(id: string, dto: UpdateMaintenanceDetailsDto) {
        const record = await this.maintenanceModel.findById(id);
        if (!record) {
            throw new NotFoundException("Không tìm thấy bản ghi bảo trì");
        }
        const nextFacilityId = dto.facilityId || record.facilityId.toString();
        const nextStart = dto.startTime || record.startTime;
        const nextEnd = dto.endTime || record.endTime;
        if (nextStart >= nextEnd) {
            throw new BadRequestException("Thời gian kết thúc phải sau thời gian bắt đầu");
        }
        await this.ensureNoBookingConflict(nextFacilityId, nextStart, nextEnd, record.id);
        return this.maintenanceModel.findByIdAndUpdate(
            id,
            {
                ...dto,
                facilityId: new Types.ObjectId(nextFacilityId),
                startTime: nextStart,
                endTime: nextEnd,
            },
            { new: true }
        );
    }

    async updateStatus(id: string, dto: UpdateMaintenanceDto) {
        const item = await this.maintenanceModel.findByIdAndUpdate(
            id,
            { status: dto.status, notes: dto.notes },
            { new: true }
        );
        if (!item) {
            throw new NotFoundException("Không tìm thấy bản ghi bảo trì");
        }
        return item;
    }

    async remove(id: string) {
        const item = await this.maintenanceModel.findByIdAndDelete(id);
        if (!item) {
            throw new NotFoundException("Không tìm thấy bản ghi bảo trì");
        }
        return item;
    }
}
