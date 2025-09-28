import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stock } from './stock.entity';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

@Injectable()
export class StockService {
    constructor(
        @InjectRepository(Stock) private readonly stockRepo: Repository<Stock>,
    ) {}

    async create(dto: CreateStockDto): Promise<Stock> {
        const stock = this.stockRepo.create(dto);
        return this.stockRepo.save(stock);
    }

    async findAll(): Promise<Stock[]> {
        return this.stockRepo.find({ order: { created_at: 'DESC' } });
    }

    async findOne(id: string): Promise<Stock> {
        const stock = await this.stockRepo.findOne({ where: { id } });
        if (!stock) throw new NotFoundException(`Stock with id ${id} not found`);
        return stock;
    }

    async update(id: string, dto: UpdateStockDto): Promise<Stock> {
        const stock = await this.findOne(id);
        Object.assign(stock, dto);
        return this.stockRepo.save(stock);
    }

    async remove(id: string): Promise<void> {
        const stock = await this.findOne(id);
        await this.stockRepo.remove(stock);
    }

    async adjustStock(productId: string, warehouseId: string, change: number): Promise<Stock> {
        let stock = await this.stockRepo.findOne({ where: { product_id: productId, warehouse_id: warehouseId } });
        if (!stock) {
        stock = this.stockRepo.create({ product_id: productId, warehouse_id: warehouseId, quantity: 0 });
        }
        stock.quantity += change;
        return this.stockRepo.save(stock);
    }
}