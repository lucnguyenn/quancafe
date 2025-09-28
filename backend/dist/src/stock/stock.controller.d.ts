import { StockService } from './stock.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto//update-stock.dto';
export declare class StockController {
    private readonly stockService;
    constructor(stockService: StockService);
    create(dto: CreateStockDto): Promise<import("./stock.entity").Stock>;
    findAll(): Promise<import("./stock.entity").Stock[]>;
    findOne(id: string): Promise<import("./stock.entity").Stock>;
    update(id: string, dto: UpdateStockDto): Promise<import("./stock.entity").Stock>;
    remove(id: string): Promise<void>;
}
