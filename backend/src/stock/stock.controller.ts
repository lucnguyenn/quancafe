import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { StockService } from './stock.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto//update-stock.dto';

@Controller('stocks')
export class StockController {
    constructor(private readonly stockService: StockService) {}

    @Post()
    async create(@Body() dto: CreateStockDto) {
        return this.stockService.create(dto);
    }

    @Get()
    async findAll() {
        return this.stockService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.stockService.findOne(id);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: UpdateStockDto) {
        return this.stockService.update(id, dto);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        return this.stockService.remove(id);
    }
}