import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { SaleService } from './sale.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { UpdateSaleDto } from './dto/update-sale.dto';

@Controller('sales')
export class SaleController {
    constructor(private readonly saleService: SaleService) {}

    @Post()
    async create(@Body() dto: CreateSaleDto) {
        return this.saleService.create(dto);
    }

    @Get()
    async findAll() {
        return this.saleService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.saleService.findOne(id);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() dto: UpdateSaleDto) {
        return this.saleService.update(id, dto);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        return this.saleService.remove(id);
    }
}