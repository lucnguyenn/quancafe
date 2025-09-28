import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { WarehouseService } from './warehouse.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';

@Controller('warehouses')
export class WarehouseController {
    constructor(private readonly warehouseService: WarehouseService) {}

    @Post()
    async create(@Body() dto: CreateWarehouseDto) {
        return this.warehouseService.create(dto);
    }

    @Get()
    async findAll() {
        return this.warehouseService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.warehouseService.findOne(id);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: UpdateWarehouseDto) {
        return this.warehouseService.update(id, dto);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        return this.warehouseService.remove(id);
    }
}