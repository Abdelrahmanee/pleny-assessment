import { IsOptional, IsString, IsArray } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FetchRestaurantsDto {
  @ApiPropertyOptional({
    example: ['Egyptian', 'Seafood'],
    description: 'Filter by cuisines, can be a comma-separated string',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.split(',').map((v) => v.trim());
    }
    return value;
  })
  cuisines?: string[];
}
