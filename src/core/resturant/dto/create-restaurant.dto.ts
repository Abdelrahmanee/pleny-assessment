import {
  IsArray,
  ArrayMinSize,
  ArrayMaxSize,
  IsString,
  ValidateNested,
  IsNotEmpty,
  IsEnum,
  IsNumber,
  Length,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class RestaurantNameDto {
  @ApiProperty({ example: 'El Tahrir', description: 'Restaurant name in English' })
  @IsString()
  @IsNotEmpty()
  en: string;

  @ApiProperty({ example: 'التحرير', description: 'Restaurant name in Arabic' })
  @IsString()
  @IsNotEmpty()
  ar: string;
}

export class LocationDto {
  @ApiProperty({
    example: 'Point',
    description: 'GeoJSON type (must be Point)',
    enum: ['Point'],
  })
  @IsEnum(['Point'])
  type: 'Point';

  @ApiProperty({
    example: [31.2357, 30.0444],
    description: 'Coordinates [longitude, latitude]',
    type: [Number],
  })
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  coordinates: number[];
}

export class CreateRestaurantDto {
  @ApiProperty({ type: RestaurantNameDto, description: 'Restaurant name (English & Arabic)' })
  @ValidateNested()
  @Type(() => RestaurantNameDto)
  name: RestaurantNameDto;

  @ApiProperty({
    type: LocationDto,
    description: 'Restaurant geo location (longitude & latitude)',
  })
  @ValidateNested()
  @Type(() => LocationDto)
  location: LocationDto;

  @ApiProperty({
    example: ['Pizza', 'Seafood'],
    description: 'List of cuisines (1 to 3)',
    type: [String],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsString({ each: true })
  cuisines: string[];
}
