import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sale } from './sale.entity';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';

@Injectable()
export class SaleService {
    constructor(
        @InjectRepository(Sale) private readonly saleRepo: Repository<Sale>,
    ) {}

    async create(dto: CreateSaleDto): Promise<Sale> {
        const sale = this.saleRepo.create({
        ...dto,
        total_amount: dto.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        });
        return this.saleRepo.save(sale);
    }

    async findAll(): Promise<Sale[]> {
        return this.saleRepo.find({ relations: ['items', 'payments'], order: { created_at: 'DESC' } });
    }

    async findOne(id: string): Promise<Sale> {
        const sale = await this.saleRepo.findOne({ where: { id }, relations: ['items', 'payments'] });
        if (!sale) throw new NotFoundException(`Sale with id ${id} not found`);
        return sale;
    }

    async update(id: string, dto: UpdateSaleDto): Promise<Sale> {
        const sale = await this.findOne(id);
        Object.assign(sale, dto);
        if (dto.items) {
        sale.total_amount = dto.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        }
        return this.saleRepo.save(sale);
    }

    async remove(id: string): Promise<void> {
        const sale = await this.findOne(id);
        await this.saleRepo.remove(sale);
    }
}