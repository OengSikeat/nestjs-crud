// modules/users/dto/user-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, plainToInstance } from 'class-transformer';
import { User } from '../entities/users.entities';

@Exclude()                       // deny-all default
export class UserResponseDto {
  @Expose() @ApiProperty() id: string;
  @Expose() @ApiProperty() userName: string;
  @Expose() @ApiProperty() email: string;
  @Expose() @ApiProperty() createdAt: Date;

  static fromEntity(entity: User): UserResponseDto {
    return plainToInstance(UserResponseDto, entity, {
      excludeExtraneousValues: true,   
    });
  }
}