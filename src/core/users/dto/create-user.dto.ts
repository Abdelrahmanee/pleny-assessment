import { IsArray, IsNotEmpty, IsString, ArrayMinSize } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'Ahmed Mohamed',
    description: 'Full name of the user',
  })
  @IsString()
  @IsNotEmpty({ message: 'full_name is required' })
  full_name: string;

  @ApiProperty({
    example: ['Egyptian', 'Seafood'],
    description: 'List of the user’s favorite cuisines (at least one required)',
    type: [String],
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one cuisine is required' })
  @IsString({ each: true })
  favorite_cuisines: string[];
}
