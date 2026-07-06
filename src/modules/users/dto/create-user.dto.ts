import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength } from "class-validator";

export class CreateUserDTO{
    @ApiProperty({
      description: 'description',
      example: 'keat'
    })
    @IsString()
    @MinLength(3)
    userName: string;

    @ApiProperty({
        description: 'email',
        example: 'oengsikeat@gmail.com'
    })
    @IsEmail()
    email: string;

    
}