import { Injectable, NotFoundException } from '@nestjs/common'; 
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm'; 
import { User } from './users.entity'; 
import { CreateUserDto } from './dto/create-user.dto'; 
import { UpdateUserDto } from './dto/update-user.dto'; 
import * as bcrypt from 'bcryptjs';

@Injectable() 
export class UsersService { 
    constructor( 
        @InjectRepository(User) 
        private readonly usersRepository: Repository<User>, 
    ) {}

    async create(dto: CreateUserDto): Promise<User> {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(dto.password, salt);

        const user = this.usersRepository.create({
        ...dto,
        password: hashedPassword,
        });
        return this.usersRepository.save(user);
    }

    async findAll(): Promise<User[]> {
        return this.usersRepository.find();
    }

    async findOne(id: number): Promise<User> {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }

    async update(id: number, dto: UpdateUserDto): Promise<User> {
        const user = await this.findOne(id);

        if (dto.password) {
        const salt = await bcrypt.genSalt(10);
        dto.password = await bcrypt.hash(dto.password, salt);
        }

        Object.assign(user, dto);
        return this.usersRepository.save(user);
    }

    async remove(id: number): Promise<void> {
        await this.usersRepository.delete(id);
    }

    async validatePassword(password: string, hashed: string): Promise<boolean> {
        return bcrypt.compare(password, hashed);
    }
}