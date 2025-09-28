import { IsString, IsNotEmpty, IsInt, IsNumber, Min, IsUUID, IsArray, ValidateNested } from 'class-validator'; 
import { Type } from 'class-transformer';

class SaleItemDto { 
    @IsUUID() 
    @IsNotEmpty() 
    product_id: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsInt()
    @Min(1)
    quantity: number;
}

class PaymentDto { 
    @IsNumber() 
    amount: number;

    @IsString() 
    @IsNotEmpty() 
    method: string; // cash, card, transfer... 
}

export class CreateSaleDto { 
    @IsString() 
    @IsNotEmpty() 
    invoice_no: string;

    @IsUUID() 
    cashier_id: string;

    @IsUUID() 
    warehouse_id: string;

    @IsArray() 
    @ValidateNested({ 
        each: true 
    })
    @Type(() => SaleItemDto) 
    items: SaleItemDto[];

    @ValidateNested() 
    @Type(() => PaymentDto) 
    payment: PaymentDto;

    @IsNumber() 
    total_amount: number;
}