import { Repository } from 'typeorm';
import { Sale } from './sale.entity';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';
export declare class SaleService {
    private readonly saleRepo;
    constructor(saleRepo: Repository<Sale>);
    create(dto: CreateSaleDto): Promise<Sale>;
    findAll(): Promise<Sale[]>;
    findOne(id: string): Promise<Sale>;
    update(id: string, dto: UpdateSaleDto): Promise<Sale>;
    remove(id: string): Promise<void>;
}
