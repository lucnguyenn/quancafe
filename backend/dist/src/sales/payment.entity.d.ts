import { Sale } from './sale.entity';
export declare class Payment {
    id: string;
    method: string;
    amount: number;
    sale: Sale;
}
