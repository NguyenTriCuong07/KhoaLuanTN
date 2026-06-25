import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Booking, BookingDocument } from "../bookings/booking.schema";
import { Facility, FacilityDocument } from "../facilities/facility.schema";
import { CreateMaintenanceDto } from "./dto/create-maintenance.dto";
import { UpdateMaintenanceDetailsDto } from "./dto/update-maintenance-details.dto";
import { UpdateMaintenanceDto } from "./dto/update-maintenance.dto";
import { Maintenance, MaintenanceDocument } from "./maintenance.schema";

type FacilityMaintenanceContext = {
    allIds: Types.ObjectId[];
    nameById: Map<string, string>;
};

@Injectable()
export class MaintenanceService {
    constructor(
        @InjectModel(Maintenance.name) private readonly maintenanceModel: Model<MaintenanceDocument>,
        @InjectModel(Booking.name) private readonly bookingModel: Model<BookingDocument>,
        @InjectModel(Facility.name) private readonly facilityModel: Model<FacilityDocument>
    ) { }

    private getIdValue(value: unknown) {
        return value instanceof Types.ObjectId ? value.toString() : String(value);
    }

    private normalizeText(value?: string) {
        return String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase();
    }

    private getImageKey(value?: string) {
        return value?.startsWith("data:image/") ? "" : value || "";
    }

    private isFootballFacility(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("bong da") || text.includes("football");
    }

    private isSmallFootballCourt(facility: { name?: string; courtType?: string; capacity?: number; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${this.getImageKey(facility.imageUrl)}`);
        return facility.courtType === "5" || facility.capacity === 10 || text.includes("football-5") || /\bsan 5|\b5 nguoi|\b5a\b|\b5b\b|\b5c\b/.test(text);
    }

    private isMergedFootballCourt(facility: { name?: string; courtType?: string; capacity?: number; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${this.getImageKey(facility.imageUrl)}`);
        return facility.courtType === "7" || facility.capacity === 14 || text.includes("football-7") || /\bsan 7|\b7 nguoi\b/.test(text);
    }

    private isIndoorVolleyballCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("volleyball-indoor") || (text.includes("bong chuyen") && text.includes("trong"));
    }

    private isBadmintonCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("cau long") || text.includes("badminton");
    }

    private isBasketballCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("bong ro") || text.includes("basketball");
    }

    private isPickleballCourt(facility: { name?: string; type?: string; imageUrl?: string }) {
        const text = this.normalizeText(`${facility.name || ""} ${facility.type || ""} ${this.getImageKey(facility.imageUrl)}`);
        return text.includes("pickleball") || text.includes("pickle");
    }

    private async getFacilityMaintenanceContext(facilityId: string): Promise<FacilityMaintenanceContext> {
        const requestedFacility = await this.facilityModel.findById(facilityId).lean();
        if (!requestedFacility) {
            throw new NotFoundException("Không tìm thấy sân");
        }

        const requestedObjectId = new Types.ObjectId(facilityId);
        const childIds = (requestedFacility.childFacilityIds || []).map((id) => this.getIdValue(id));
        const parentIds = new Set<string>();

        if (requestedFacility.parentFacilityId) {
            parentIds.add(this.getIdValue(requestedFacility.parentFacilityId));
        }

        const parentFacilities = await this.facilityModel.find({ childFacilityIds: requestedObjectId }, { _id: 1 }).lean();
        parentFacilities.forEach((facility) => parentIds.add(this.getIdValue(facility._id)));

        if (this.isFootballFacility(requestedFacility)) {
            const footballFacilities = await this.facilityModel
                .find({}, { name: 1, type: 1, courtType: 1, capacity: 1, imageUrl: 1 })
                .lean();
            const relatedFootballFacilities = footballFacilities.filter((facility) => this.isFootballFacility(facility));

            if (this.isMergedFootballCourt(requestedFacility)) {
                relatedFootballFacilities
                    .filter((facility) => this.isSmallFootballCourt(facility))
                    .forEach((facility) => childIds.push(this.getIdValue(facility._id)));
            }

            if (this.isSmallFootballCourt(requestedFacility)) {
                relatedFootballFacilities
                    .filter((facility) => this.isMergedFootballCourt(facility))
                    .forEach((facility) => parentIds.add(this.getIdValue(facility._id)));
            }
        }

        if (this.isIndoorVolleyballCourt(requestedFacility) || this.isBadmintonCourt(requestedFacility)) {
            const indoorFacilities = await this.facilityModel.find({}, { name: 1, type: 1, imageUrl: 1 }).lean();

            if (this.isIndoorVolleyballCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isBadmintonCourt(facility))
                    .forEach((facility) => childIds.push(this.getIdValue(facility._id)));
            }

            if (this.isBadmintonCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isIndoorVolleyballCourt(facility))
                    .forEach((facility) => parentIds.add(this.getIdValue(facility._id)));
            }
        }

        if (this.isBasketballCourt(requestedFacility) || this.isPickleballCourt(requestedFacility)) {
            const indoorFacilities = await this.facilityModel.find({}, { name: 1, type: 1, imageUrl: 1 }).lean();

            if (this.isBasketballCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isPickleballCourt(facility))
                    .forEach((facility) => childIds.push(this.getIdValue(facility._id)));
            }

            if (this.isPickleballCourt(requestedFacility)) {
                indoorFacilities
                    .filter((facility) => this.isBasketballCourt(facility))
                    .forEach((facility) => parentIds.add(this.getIdValue(facility._id)));
            }
        }

        const relatedIds = Array.from(new Set([facilityId, ...childIds, ...Array.from(parentIds)]));
        const allIds = relatedIds.map((id) => new Types.ObjectId(id));
        const facilities = await this.facilityModel.find({ _id: { $in: allIds } }, { name: 1 }).lean();
        const nameById = new Map(facilities.map((facility) => [this.getIdValue(facility._id), facility.name]));

        return { allIds, nameById };
    }

    private ensureValidTimeRange(startTime: Date, endTime: Date) {
        if (startTime >= endTime) {
            throw new BadRequestException("Thời gian kết thúc phải sau thời gian bắt đầu");
        }
    }

    private ensureWholeHour(startTime: Date, endTime: Date) {
        const isWholeHour = (date: Date) =>
            date.getMinutes() === 0 && date.getSeconds() === 0 && date.getMilliseconds() === 0;
        if (!isWholeHour(startTime) || !isWholeHour(endTime)) {
            throw new BadRequestException("Thời gian bảo trì phải chọn giờ chẵn, ví dụ 08:00, 09:00");
        }
    }

    private ensureNotInPast(startTime: Date) {
        if (startTime.getTime() < Date.now()) {
            throw new BadRequestException("Ngày giờ bảo trì phải bằng hoặc trễ hơn thời điểm hiện tại");
        }
    }

    private async ensureNoBookingConflict(
        facilityId: string,
        startTime: Date,
        endTime: Date,
        excludeMaintenanceId?: string
    ) {
        const context = await this.getFacilityMaintenanceContext(facilityId);
        const bookingConflict = await this.bookingModel.findOne({
            facilityId: { $in: context.allIds },
            status: { $in: ["pending", "approved"] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
        });
        if (bookingConflict) {
            const facilityName = context.nameById.get(bookingConflict.facilityId.toString()) || "Sân liên quan";
            throw new BadRequestException(`Lịch bảo trì trùng với yêu cầu đặt lịch của ${facilityName}`);
        }

        const maintenanceFilter: Record<string, unknown> = {
            facilityId: { $in: context.allIds },
            status: { $in: ["scheduled", "in_progress"] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime },
        };
        if (excludeMaintenanceId) {
            maintenanceFilter._id = { $ne: new Types.ObjectId(excludeMaintenanceId) };
        }
        const maintenanceConflict = await this.maintenanceModel.findOne(maintenanceFilter);
        if (maintenanceConflict) {
            const facilityName = context.nameById.get(maintenanceConflict.facilityId.toString()) || "Sân liên quan";
            throw new BadRequestException(`Khung bảo trì trùng với lịch bảo trì khác của ${facilityName}`);
        }
    }

    async create(dto: CreateMaintenanceDto) {
        this.ensureValidTimeRange(dto.startTime, dto.endTime);
        this.ensureWholeHour(dto.startTime, dto.endTime);
        this.ensureNotInPast(dto.startTime);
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
        this.ensureValidTimeRange(nextStart, nextEnd);
        this.ensureWholeHour(nextStart, nextEnd);
        this.ensureNotInPast(nextStart);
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
