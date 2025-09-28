import { IsOptional, IsInt, IsNumber, Min, IsString, IsArray, ValidateNested } from 'class-validator'; 
import { Type } from 'class-transformer';

class UpdateSaleItemDto { 
    @IsInt()
    productId: number;

    @IsNumber()
    @Min(0)
    @IsOptional()
    price?: number;

    @IsInt()
    @Min(1)
    @IsOptional()
    quantity?: number;
}

class UpdatePaymentDto { 
    @IsOptional() 
    @IsNumber() 
    amount?: number;

    @IsOptional() 
    @IsString() 
    method?: string; 
}

export class UpdateSaleDto { 
    @IsOptional() 
    @IsString() invoice_no?: string;

    @IsOptional() 
    @IsArray() 
    @ValidateNested({ each: true }) 
    @Type(() => UpdateSaleItemDto) 
    items?: UpdateSaleItemDto[];

    @IsOptional() 
    @ValidateNested() 
    @Type(() => UpdatePaymentDto) 
    payment?: UpdatePaymentDto;

    @IsOptional() 
    @IsNumber() 
    total_amount?: number; 
}