import { WarehouseService } from './warehouse.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
export declare class WarehouseController {
    private readonly warehouseService;
    constructor(warehouseService: WarehouseService);
    create(dto: CreateWarehouseDto): Promise<import("./warehouse.entity").Warehouse>;
    findAll(): Promise<import("./warehouse.entity").Warehouse[]>;
    findOne(id: string): Promise<import("./warehouse.entity").Warehouse>;
    update(id: string, dto: UpdateWarehouseDto): Promise<import("./warehouse.entity").Warehouse>;
    remove(id: string): Promise<void>;
}
