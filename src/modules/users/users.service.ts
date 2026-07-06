import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { User } from "./entities/users.entities";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateUserDTO } from "./dto/create-user.dto";
import { UserResponseDto } from "./dto/user-response.dto";

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async getAll(): Promise<UserResponseDto[]> {
        const users = await this.userRepository.find();
        return users.map(UserResponseDto.fromEntity)
    }

    async createUser(dto: CreateUserDTO): Promise<UserResponseDto> {
        const existing = await this.userRepository.findOneBy({ email: dto.email });
        if (existing) {
            throw new BadRequestException('email already exist');
        }
        const user = this.userRepository.create(dto);
        return UserResponseDto.fromEntity(user);
    }
    async getUserById(id: string): Promise<UserResponseDto> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException(`user ${id} not found`);
        }
        return UserResponseDto.fromEntity(user);
    }

}