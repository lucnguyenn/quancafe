import { IsString, IsOptional, IsEmail, MinLength } from 'class-validator';

export class UpdateUserDto { 
    @IsString() 
    @IsOptional() 
    full_name?: string;

    @IsOptional() 
    username?: string;

    @IsString() 
    @MinLength(6) 
    @IsOptional() 
    password?: string;

    @IsString() 
    @IsOptional() 
    role?: string; 
}