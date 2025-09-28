import { IsString, IsNotEmpty, IsEmail, MinLength, IsOptional } from 'class-validator';

export class CreateUserDto { 
    @IsString() 
    @IsNotEmpty() 
    full_name: string;

    username: string;

    @IsString() 
    @MinLength(6) 
    password: string;

    @IsString() 
    @IsOptional() 
    role?: string; // admin, cashier, manager... 
}