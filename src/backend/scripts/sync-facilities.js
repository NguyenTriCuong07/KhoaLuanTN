const mongoose = require("mongoose");

const uri = process.env.MONGO_URI || "mongodb://localhost:27017/tvugym";
const now = () => new Date();

const canonicalFacilities = [
    {
        key: "volleyball-indoor",
        name: "Sân bóng chuyền trong nhà",
        zone: "Trong nhà",
        address: "Khu trong nhà - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Bóng chuyền",
        capacity: 24,
        pricePerHour: 240000,
        imageUrl: "volleyball-indoor",
        status: "active",
        courtType: "volleyball-combined",
    },
    {
        key: "volleyball-outdoor",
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
        key: "badminton",
        name: "Sân cầu lông 1",
        zone: "Trong nhà",
        address: "Khu cầu lông 1 - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Cầu lông",
        capacity: 4,
        pricePerHour: 120000,
        imageUrl: "badminton",
        status: "active",
        courtType: "badminton-child",
    },
    {
        key: "badminton-2",
        name: "Sân cầu lông 2",
        zone: "Trong nhà",
        address: "Khu cầu lông 2 - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Cầu lông",
        capacity: 4,
        pricePerHour: 120000,
        imageUrl: "badminton",
        status: "active",
        courtType: "badminton-child",
    },
    {
        key: "pickleball",
        name: "Sân pickleball 1",
        zone: "Trong nhà",
        address: "Khu pickleball 1 - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Pickleball",
        capacity: 4,
        pricePerHour: 150000,
        imageUrl: "pickleball",
        status: "active",
        courtType: "pickleball-child",
    },
    {
        key: "pickleball-2",
        name: "Sân pickleball 2",
        zone: "Trong nhà",
        address: "Khu pickleball 2 - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Pickleball",
        capacity: 4,
        pricePerHour: 150000,
        imageUrl: "pickleball",
        status: "active",
        courtType: "pickleball-child",
    },
    {
        key: "basketball",
        name: "Sân bóng rổ",
        zone: "Trong nhà",
        address: "Khu bóng rổ - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Bóng rổ",
        capacity: 20,
        pricePerHour: 300000,
        imageUrl: "basketball",
        status: "active",
        courtType: "basketball-combined",
    },
    {
        key: "football-5a",
        name: "Sân bóng đá nhân tạo 5 người",
        zone: "Ngoài trời",
        address: "Khu sân bóng đá 5A - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Bóng đá nhân tạo",
        capacity: 10,
        pricePerHour: 180000,
        imageUrl: "football-5",
        status: "active",
        courtType: "5",
    },
    {
        key: "football-5b",
        name: "Sân 5B",
        zone: "Ngoài trời",
        address: "Khu sân bóng đá 5B - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Bóng đá nhân tạo",
        capacity: 10,
        pricePerHour: 180000,
        imageUrl: "football-5",
        status: "active",
        courtType: "5",
    },
    {
        key: "football-5c",
        name: "Sân 5C",
        zone: "Ngoài trời",
        address: "Khu sân bóng đá 5C - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Bóng đá nhân tạo",
        capacity: 10,
        pricePerHour: 180000,
        imageUrl: "football-5",
        status: "active",
        courtType: "5",
    },
    {
        key: "football-7",
        name: "Sân bóng đá nhân tạo 7 người",
        zone: "Ngoài trời",
        address: "Khu sân bóng đá 7 người - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
        type: "Bóng đá nhân tạo",
        capacity: 14,
        pricePerHour: 300000,
        imageUrl: "football-7",
        status: "active",
        courtType: "7",
    },
];

function normalizeText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function getFacilityKeyFromName(name) {
    const text = normalizeText(name);
    if (text.includes("5b")) return "football-5b";
    if (text.includes("5c")) return "football-5c";
    if (text.includes("7 nguoi") || text.includes("san 7")) return "football-7";
    if (text.includes("5 nguoi") || text.includes("san 5a")) return "football-5a";
    if (text.includes("bong chuyen trong")) return "volleyball-indoor";
    if (text.includes("bong chuyen ngoai")) return "volleyball-outdoor";
    if (text.includes("cau long 2")) return "badminton-2";
    if (text.includes("cau long")) return "badminton";
    if (text.includes("pickleball 2")) return "pickleball-2";
    if (text.includes("pickle")) return "pickleball";
    if (text.includes("bong ro")) return "basketball";
    return "";
}

function buildFacilityQuery(facility) {
    const query = [{ syncKey: facility.key }, { name: facility.name }];
    if (facility.key === "badminton") {
        query.push({ imageUrl: "badminton", name: { $not: /2/i } });
        query.push({ name: /^Sân cầu lông$/i });
    }
    if (facility.key === "badminton-2") {
        query.push({ name: /cầu lông 2/i });
    }
    if (facility.key === "pickleball") {
        query.push({ imageUrl: "pickleball", name: { $not: /2/i } });
        query.push({ name: /^Sân pickleball$/i });
    }
    if (facility.key === "pickleball-2") {
        query.push({ name: /pickleball 2/i });
    }
    if (facility.key === "football-5a") {
        query.push({ name: /5 ng/i });
        query.push({ imageUrl: "football-5", name: { $not: /5B|5C/i } });
    }
    if (facility.key === "football-7") {
        query.push({ name: /7 ng/i });
        query.push({ imageUrl: "football-7" });
    }
    return { $or: query };
}

async function upsertFacility(db, facility) {
    const existing = await db.collection("facilities").findOne(buildFacilityQuery(facility));
    const payload = {
        ...facility,
        syncKey: facility.key,
        updatedAt: now(),
    };
    delete payload.key;

    if (existing) {
        await db.collection("facilities").updateOne({ _id: existing._id }, { $set: payload });
        return existing._id;
    }

    const result = await db.collection("facilities").insertOne({
        ...payload,
        createdAt: now(),
    });
    return result.insertedId;
}

async function syncCombination(db, parentId, childIds, parentCourtType, childCourtType) {
    await db.collection("facilities").updateOne(
        { _id: parentId },
        {
            $set: {
                childFacilityIds: childIds,
                parentFacilityId: null,
                courtType: parentCourtType,
                updatedAt: now(),
            },
        }
    );
    await db.collection("facilities").updateMany(
        { _id: { $in: childIds } },
        {
            $set: {
                parentFacilityId: parentId,
                childFacilityIds: [],
                courtType: childCourtType,
                updatedAt: now(),
            },
        }
    );
}

async function run() {
    await mongoose.connect(uri);
    const db = mongoose.connection.db;
    const idByKey = {};

    for (const facility of canonicalFacilities) {
        idByKey[facility.key] = await upsertFacility(db, facility);
    }

    await syncCombination(
        db,
        idByKey["football-7"],
        ["football-5a", "football-5b", "football-5c"].map((key) => idByKey[key]),
        "7",
        "5"
    );

    await syncCombination(
        db,
        idByKey["volleyball-indoor"],
        ["badminton", "badminton-2"].map((key) => idByKey[key]),
        "volleyball-combined",
        "badminton-child"
    );

    await syncCombination(
        db,
        idByKey["basketball"],
        ["pickleball", "pickleball-2"].map((key) => idByKey[key]),
        "basketball-combined",
        "pickleball-child"
    );

    const bookings = await db.collection("bookings").find({}).toArray();
    for (const booking of bookings) {
        const key = getFacilityKeyFromName(booking.courtName || booking.purpose || booking.notes);
        if (key && idByKey[key]) {
            await db.collection("bookings").updateOne(
                { _id: booking._id },
                { $set: { facilityId: idByKey[key], updatedAt: now() } }
            );
        }
    }

    const maintenances = await db.collection("maintenances").find({}).toArray();
    for (const maintenance of maintenances) {
        const key = getFacilityKeyFromName(maintenance.title || maintenance.notes);
        if (key && idByKey[key]) {
            await db.collection("maintenances").updateOne(
                { _id: maintenance._id },
                { $set: { facilityId: idByKey[key], updatedAt: now() } }
            );
        }
    }

    await mongoose.disconnect();
    console.log("Đã đồng bộ DB: Sân 7 = 3 sân 5, bóng chuyền trong nhà = 2 cầu lông, bóng rổ = 2 pickleball.");
}

run().catch((error) => {
    console.error(error);
    process.exit(1);
});
