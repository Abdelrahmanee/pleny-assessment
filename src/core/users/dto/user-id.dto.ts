import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UserIdDto {
  @ApiProperty({
    example: '66fbc8b1b28a4e7cd5f4b7d9',
    description: 'Unique identifier of the user',
  })
  @IsString()
  @IsNotEmpty()
  userId: string;
}
