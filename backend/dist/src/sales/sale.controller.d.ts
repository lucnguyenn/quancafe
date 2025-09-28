import { SaleService } from './sale.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';
export declare class SaleController {
    private readonly saleService;
    constructor(saleService: SaleService);
    create(dto: CreateSaleDto): Promise<import("./sale.entity").Sale>;
    findAll(): Promise<import("./sale.entity").Sale[]>;
    findOne(id: string): Promise<import("./sale.entity").Sale>;
    update(id: string, dto: UpdateSaleDto): Promise<import("./sale.entity").Sale>;
    remove(id: string): Promise<void>;
}
