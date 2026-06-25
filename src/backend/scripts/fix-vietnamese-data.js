const mongoose = require("mongoose");

const uri = process.env.MONGO_URI || "mongodb://localhost:27017/tvugym";

const facilityCorrections = [
    {
        match: /bóng chuyền trong nhà/i,
        data: {
            name: "Sân bóng chuyền trong nhà",
            zone: "Trong nhà",
            address: "Khu trong nhà - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
            type: "Bóng chuyền",
        },
    },
    {
        match: /bóng chuyền ngoài trời/i,
        data: {
            name: "Sân bóng chuyền ngoài trời",
            zone: "Ngoài trời",
            address: "Khu ngoài trời - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
            type: "Bóng chuyền",
        },
    },
    {
        match: /cầu lông/i,
        data: {
            name: "Sân cầu lông",
            zone: "Trong nhà",
            address: "Khu cầu lông - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
            type: "Cầu lông",
        },
    },
    {
        match: /pickleball/i,
        data: {
            name: "Sân pickleball",
            zone: "Trong nhà",
            address: "Khu pickleball - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
            type: "Pickleball",
        },
    },
    {
        match: /bóng rổ/i,
        data: {
            name: "Sân bóng rổ",
            zone: "Trong nhà",
            address: "Khu bóng rổ - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
            type: "Bóng rổ",
        },
    },
    {
        match: /5 người/i,
        data: {
            name: "Sân bóng đá nhân tạo 5 người",
            zone: "Ngoài trời",
            address: "Khu sân bóng đá 5 người - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
            type: "Bóng đá nhân tạo",
        },
    },
    {
        match: /7 người/i,
        data: {
            name: "Sân bóng đá nhân tạo 7 người",
            zone: "Ngoài trời",
            address: "Khu sân bóng đá 7 người - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh",
            type: "Bóng đá nhân tạo",
        },
    },
];

function normalizeText(value) {
    return String(value || "")
        .replace(/B.ng chuy.n/gi, "Bóng chuyền")
        .replace(/B.ng r./gi, "Bóng rổ")
        .replace(/B.ng .á nh.n t.o/gi, "Bóng đá nhân tạo")
        .replace(/C.u l.ng/gi, "Cầu lông")
        .replace(/Trong nh./gi, "Trong nhà")
        .replace(/Ngo.i tr.i/gi, "Ngoài trời");
}

function defaultAddress(zone) {
    return `${zone || "Khu sân"} - Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh`;
}

async function run() {
    await mongoose.connect(uri);
    const db = mongoose.connection.db;
    const facilities = await db.collection("facilities").find({}).toArray();

    for (const facility of facilities) {
        const normalizedName = normalizeText(facility.name);
        const correction = facilityCorrections.find((item) => item.match.test(normalizedName));
        const data = correction
            ? correction.data
            : {
                  name: normalizedName,
                  zone: normalizeText(facility.zone),
                  address: facility.address || defaultAddress(normalizeText(facility.zone)),
                  type: normalizeText(facility.type),
              };

        await db.collection("facilities").updateOne(
            { _id: facility._id },
            {
                $set: {
                    ...data,
                    updatedAt: new Date(),
                },
            }
        );
    }

    await mongoose.disconnect();
    console.log("Đã chuẩn hóa tiếng Việt cho dữ liệu sân.");
}

run().catch((error) => {
    console.error(error);
    process.exit(1);
});
