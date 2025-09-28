import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

// Import các modules
import { UsersModule } from './users/users.module';
import { ProductModule } from './products/product.module';
import { StockModule } from './stock/stock.module';
import { WarehouseModule } from './warehouses/warehouse.module';
import { SaleModule } from './sales/sale.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),

        // Kết nối database
        TypeOrmModule.forRoot({
            type: 'postgres',            // hoặc 'mysql'
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT, 10) || 5432,
            username: process.env.DB_USER || 'postgres',
            password: process.env.DB_PASS || 'postgres',
            database: process.env.DB_NAME || 'posdb',
            autoLoadEntities: true,
            synchronize: true,           // ⚠️ Chỉ bật khi dev
        }),

        // Các modules nghiệp vụ
        UsersModule,
        ProductModule,
        StockModule,
        WarehouseModule,
        SaleModule,
    ],
})
export class AppModule {}