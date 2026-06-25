import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
    getRoot() {
        return {
            name: "TVU Gym Management API",
            status: "ok",
        };
    }
}
