import { Repository } from 'typeorm';
import { Stock } from './stock.entity';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
export declare class StockService {
    private readonly stockRepo;
    constructor(stockRepo: Repository<Stock>);
    create(dto: CreateStockDto): Promise<Stock>;
    findAll(): Promise<Stock[]>;
    findOne(id: string): Promise<Stock>;
    update(id: string, dto: UpdateStockDto): Promise<Stock>;
    remove(id: string): Promise<void>;
    adjustStock(productId: string, warehouseId: string, change: number): Promise<Stock>;
}
