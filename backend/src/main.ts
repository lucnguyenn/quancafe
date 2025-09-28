import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // ✅ bật CORS
    app.enableCors({
        origin: 'http://localhost:5173', // cho phép frontend vite
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
    });

    // Global prefix cho API
    app.setGlobalPrefix('api');

    // Global validation cho DTO
    app.useGlobalPipes(
        new ValidationPipe({
        whitelist: true, // Bỏ qua field thừa
        forbidNonWhitelisted: true, // Báo lỗi nếu có field không mong muốn
        transform: true, // Tự động transform kiểu dữ liệu
        }),
    );

    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`🚀 Server running on http://localhost:${port}/api`);
}
bootstrap();