import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateVoucherDto } from "./dto/create-voucher.dto";
import { UpdateVoucherDto } from "./dto/update-voucher.dto";
import { Voucher, VoucherDocument } from "./voucher.schema";

function normalizeCode(code: string) {
    return code.trim().toUpperCase();
}

function startOfDay(value: Date) {
    const date = new Date(value);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
}

function endOfDay(value: Date) {
    const date = new Date(value);
    date.setHours(23, 59, 59, 999);
    return date.getTime();
}

function assertDateRange(startDate?: Date, endDate?: Date) {
    if (startDate && endDate && new Date(endDate).getTime() < new Date(startDate).getTime()) {
        throw new BadRequestException("Ngày kết thúc phải bằng hoặc sau ngày bắt đầu.");
    }
}

function parseReferenceDate(value?: string) {
    if (!value) {
        return Date.now();
    }

    const parsed = new Date(`${value}T12:00:00`);
    if (Number.isNaN(parsed.getTime())) {
        throw new BadRequestException("Ngày kiểm tra mã giảm giá không hợp lệ.");
    }

    return parsed.getTime();
}

@Injectable()
export class VouchersService {
    constructor(@InjectModel(Voucher.name) private readonly voucherModel: Model<VoucherDocument>) { }

    async create(dto: CreateVoucherDto) {
        assertDateRange(dto.startDate, dto.endDate);
        return this.voucherModel.create({
            ...dto,
            code: normalizeCode(dto.code),
            status: dto.status || "active",
            usageLimit: dto.usageLimit || 0,
        });
    }

    async findAll(filters: { status?: string; code?: string }) {
        const filter: Record<string, unknown> = {};
        if (filters.status) {
            filter.status = filters.status;
        }
        if (filters.code) {
            filter.code = new RegExp(filters.code.trim(), "i");
        }
        return this.voucherModel.find(filter).sort({ createdAt: -1 });
    }

    async update(id: string, dto: UpdateVoucherDto) {
        assertDateRange(dto.startDate, dto.endDate);
        const payload = {
            ...dto,
            ...(dto.code ? { code: normalizeCode(dto.code) } : {}),
        };
        const voucher = await this.voucherModel.findByIdAndUpdate(id, payload, { new: true });
        if (!voucher) {
            throw new NotFoundException("Không tìm thấy mã giảm giá.");
        }
        return voucher;
    }

    async remove(id: string) {
        const voucher = await this.voucherModel.findByIdAndDelete(id);
        if (!voucher) {
            throw new NotFoundException("Không tìm thấy mã giảm giá.");
        }
        return voucher;
    }

    async validate(code: string, date?: string) {
        if (!code?.trim()) {
            throw new BadRequestException("Vui lòng nhập mã giảm giá.");
        }

        const voucher = await this.voucherModel.findOne({ code: normalizeCode(code) });
        if (!voucher) {
            throw new NotFoundException("Mã giảm giá không khả dụng.");
        }

        if (voucher.status === "expired") {
            throw new BadRequestException("Mã giảm giá đã hết hạn.");
        }

        if (voucher.status !== "active") {
            throw new BadRequestException("Mã giảm giá đang tạm tắt.");
        }

        const referenceTime = parseReferenceDate(date);
        if (startOfDay(voucher.startDate) > referenceTime) {
            throw new BadRequestException("Mã giảm giá chưa đến thời gian áp dụng.");
        }
        if (endOfDay(voucher.endDate) < referenceTime) {
            throw new BadRequestException("Mã giảm giá đã hết hạn.");
        }
        if (voucher.usageLimit > 0 && voucher.usedCount >= voucher.usageLimit) {
            throw new BadRequestException("Mã giảm giá đã hết lượt sử dụng.");
        }

        return voucher;
    }
}
