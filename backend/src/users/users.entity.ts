import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users') 
export class User { 
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 150 }) 
    full_name: string;

    @Column({ type: 'varchar', unique: true }) 
    username: string;

    @Column({ type: 'varchar' }) 
    password: string;

    @Column({ type: 'varchar', default: 'cashier' }) 
    role: string;

    @CreateDateColumn({ type: 'timestamp with time zone' }) 
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamp with time zone' }) 
    updated_at: Date; 
}