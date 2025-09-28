import { IsString, IsNotEmpty, IsNumber, IsOptional, IsUUID } from 'class-validator';

export class CreateProductDto { 
    @IsString() 
    @IsNotEmpty() 
    name: string;

    @IsString() 
    @IsOptional() 
    sku?: string;

    @IsNumber() 
    price: number;

    @IsUUID() 
    @IsOptional() 
    category_id?: string;

    @IsString() 
    @IsOptional() 
    description?: string; 
}