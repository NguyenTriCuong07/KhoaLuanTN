import { BadRequestException, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { json, urlencoded } from "express";
import { AppModule } from "./app.module";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.use(json({ limit: "5mb" }));
    app.use(urlencoded({ extended: true, limit: "5mb" }));
    app.setGlobalPrefix("api");
    app.enableCors({
        origin: true,
        credentials: true,
    });
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
            exceptionFactory: () => new BadRequestException("Dữ liệu gửi lên không hợp lệ"),
        })
    );

    await app.listen(3000);
}

bootstrap();
