import { SaleItem } from './sale-item.entity';
import { Payment } from './payment.entity';
export declare class Sale {
    id: string;
    customer_name?: string;
    total_amount: number;
    status: string;
    items: SaleItem[];
    payments: Payment[];
    created_at: Date;
    updated_at: Date;
}
