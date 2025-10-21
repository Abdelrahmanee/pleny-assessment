import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddRestaurantToFollowingListDto {
  @ApiProperty({
    example: '66fbc8b1b28a4e7cd5f4b7d9',
    description: 'The unique ID of the user who wants to follow the restaurant',
  })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({
    example: '66fbc8b1b28a4e7cd5f4b7da',
    description: 'The unique ID of the restaurant to be followed',
  })
  @IsString()
  @IsNotEmpty()
  restaurantId: string;
}
