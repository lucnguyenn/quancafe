import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sale } from './sale.entity';
import { SaleItem } from './sale-item.entity';
import { Payment } from './payment.entity';
import { SaleService } from './sale.service';
import { SaleController } from './sale.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Sale, SaleItem, Payment])],
    controllers: [SaleController],
    providers: [SaleService],
    exports: [SaleService],
})
export class SaleModule {}