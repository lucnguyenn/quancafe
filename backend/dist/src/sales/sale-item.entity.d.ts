import { Sale } from './sale.entity';
export declare class SaleItem {
    id: string;
    product_id: string;
    quantity: number;
    price: number;
    sale: Sale;
}
