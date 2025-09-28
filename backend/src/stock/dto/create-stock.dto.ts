import { IsUUID, IsNumber, IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateStockDto { 
    @IsUUID() 
    @IsNotEmpty() 
    warehouse_id: string;

    @IsUUID() 
    @IsNotEmpty() 
    product_id: string;

    @IsNumber() 
    quantity: number;

    @IsString() 
    @IsOptional() 
    note?: string; 
}