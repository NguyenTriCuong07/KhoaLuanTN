import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { ContactRequest, ContactRequestDocument } from "./contact-request.schema";
import { CreateContactRequestDto } from "./dto/create-contact-request.dto";
import { UpdateContactRequestDto } from "./dto/update-contact-request.dto";

function buildRequestCode() {
    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
        now.getDate()
    ).padStart(2, "0")}`;
    const random = Math.random().toString(36).slice(2, 7).toUpperCase();
    return `LH-${stamp}-${random}`;
}

function escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

@Injectable()
export class ContactsService {
    constructor(
        @InjectModel(ContactRequest.name)
        private readonly contactRequestModel: Model<ContactRequestDocument>
    ) { }

    async create(dto: CreateContactRequestDto) {
        if (!dto.acceptedTerms) {
            throw new BadRequestException("Vui lòng xác nhận thông tin trước khi gửi yêu cầu.");
        }

        const request = await this.contactRequestModel.create({
            ...dto,
            attachments: dto.attachments || [],
            requestCode: buildRequestCode(),
            status: "new",
            confirmationEmailSent: false,
        });

        return {
            requestCode: request.requestCode,
            status: request.status,
            createdAt: request.createdAt,
            message: "Yêu cầu liên hệ đã được ghi nhận.",
        };
    }

    async findAll(filters: { status?: string; requestType?: string; email?: string }) {
        const filter: Record<string, unknown> = {};
        if (filters.status) {
            filter.status = filters.status;
        }
        if (filters.requestType) {
            filter.requestType = filters.requestType;
        }
        if (filters.email) {
            filter.email = new RegExp(filters.email, "i");
        }
        return this.contactRequestModel.find(filter).sort({ createdAt: -1 });
    }

    async lookup(params: { requestCode?: string; email?: string }) {
        const filter: Record<string, unknown> = {};
        if (params.requestCode) {
            filter.requestCode = params.requestCode.trim().toUpperCase();
        }
        if (params.email) {
            filter.email = new RegExp(`^${params.email.trim()}$`, "i");
        }
        if (!Object.keys(filter).length) {
            throw new BadRequestException("Vui lòng nhập mã yêu cầu hoặc email đã đăng ký.");
        }

        return this.contactRequestModel
            .find(filter)
            .select("requestCode createdAt requestType status subject response")
            .sort({ createdAt: -1 });
    }

    async findMine(user?: { sub?: string; username?: string }) {
        const username = user?.username?.trim();
        const userId = user?.sub?.trim();
        if (!username && !userId) {
            return [];
        }
        const orConditions: Record<string, unknown>[] = [];
        if (userId) {
            orConditions.push({ createdBy: userId });
        }
        if (username) {
            const escapedUsername = escapeRegex(username);
            orConditions.push(
                { createdByUsername: new RegExp(`^${escapedUsername}$`, "i") },
                { fullName: new RegExp(`^${escapedUsername}$`, "i") },
                { email: new RegExp(`^${escapedUsername}$`, "i") }
            );
        }

        return this.contactRequestModel
            .find({
                $or: orConditions,
            })
            .select("requestCode createdAt updatedAt requestType status subject detail response")
            .sort({ createdAt: -1 });
    }

    async update(id: string, dto: UpdateContactRequestDto) {
        const request = await this.contactRequestModel.findByIdAndUpdate(id, dto, { new: true });
        if (!request) {
            throw new NotFoundException("Không tìm thấy yêu cầu liên hệ.");
        }
        return request;
    }
}
