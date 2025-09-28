import { IsString, IsOptional, IsNumber, IsUUID } from 'class-validator';

export class UpdateProductDto { 
    @IsString() 
    @IsOptional() 
    name?: string;

    @IsString() 
    @IsOptional() 
    sku?: string;

    @IsNumber() 
    @IsOptional() 
    price?: number;

    @IsUUID() 
    @IsOptional() 
    category_id?: string;

    @IsString() 
    @IsOptional() 
    description?: string; 
}