import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from "@nestjs/common";
import { UsersService } from "./users.service";
import { ApiTags } from "@nestjs/swagger";
import { User } from "./entities/users.entities";
import { CreateUserDTO } from "./dto/create-user.dto";
import { UserResponseDto } from "./dto/user-response.dto";


@Controller('users')
@ApiTags('users')
export class UsersController{
    constructor(private readonly userService:UsersService){}

    @Get()
    getUser(): Promise<UserResponseDto[]>{
        return this.userService.getAll();
    }
    @Post()
    createUser(@Body() dto: CreateUserDTO): Promise<UserResponseDto>{
        return this.userService.createUser(dto);
    }
    @Get(':id')
    getUserById(@Param('id', ParseUUIDPipe) id:string): Promise<UserResponseDto>{
        return this.userService.getUserById(id);
    }
}