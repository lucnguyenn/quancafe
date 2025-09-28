import { IsUUID, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateStockDto { 
    @IsUUID() 
    @IsOptional() 
    warehouse_id?: string;

    @IsUUID() 
    @IsOptional() 
    product_id?: string;

    @IsNumber() 
    @IsOptional() 
    quantity?: number;

    @IsString() 
    @IsOptional() 
    note?: string; 
}