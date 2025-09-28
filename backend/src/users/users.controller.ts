import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    // Tạo user mới
    @Post()
    async create(@Body() dto: CreateUserDto) {
        return this.usersService.create(dto);
    }

    // Lấy danh sách user
    @Get()
    async findAll() {
        return this.usersService.findAll();
    }

    // Lấy 1 user theo id
    // 👉 Nếu bạn dùng ID dạng number (AUTO INCREMENT) thì để ParseIntPipe
    // 👉 Nếu bạn dùng UUID (string) thì bỏ ParseIntPipe đi
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id);
    }

    // Cập nhật user
    @Patch(':id')
    async update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
        return this.usersService.update(id as any, dto);
    }

    // Xóa user
    @Delete(':id')
    async remove(@Param('id') id: string) {
        return this.usersService.remove(id as any);
    }

    // API test đăng nhập (so sánh password với DB)
    @Post('login')
    async login(
        @Body('username') username: string,
        @Body('password') password: string,
    ) {
        const users = await this.usersService.findAll();
        const user = users.find((u) => u.username === username);

        if (!user) {
            throw new BadRequestException('User not found');
        }

        const isMatch = await this.usersService.validatePassword(
        password,
        user.password,
        );

        if (!isMatch) {
            throw new BadRequestException('Invalid password');
        }

        return { message: 'Login successful', user };
    }
}