declare class SaleItemDto {
    product_id: string;
    price: number;
    quantity: number;
}
declare class PaymentDto {
    amount: number;
    method: string;
}
export declare class CreateSaleDto {
    invoice_no: string;
    cashier_id: string;
    warehouse_id: string;
    items: SaleItemDto[];
    payment: PaymentDto;
    total_amount: number;
}
export {};
