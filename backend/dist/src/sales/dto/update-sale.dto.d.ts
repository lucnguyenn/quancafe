declare class UpdateSaleItemDto {
    productId: number;
    price?: number;
    quantity?: number;
}
declare class UpdatePaymentDto {
    amount?: number;
    method?: string;
}
export declare class UpdateSaleDto {
    invoice_no?: string;
    items?: UpdateSaleItemDto[];
    payment?: UpdatePaymentDto;
    total_amount?: number;
}
export {};
