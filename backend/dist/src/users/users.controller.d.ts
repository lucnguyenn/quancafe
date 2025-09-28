import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(dto: CreateUserDto): Promise<import("./users.entity").User>;
    findAll(): Promise<import("./users.entity").User[]>;
    findOne(id: number): Promise<import("./users.entity").User>;
    update(id: string, dto: UpdateUserDto): Promise<import("./users.entity").User>;
    remove(id: string): Promise<void>;
    login(username: string, password: string): Promise<{
        message: string;
        user: import("./users.entity").User;
    }>;
}
