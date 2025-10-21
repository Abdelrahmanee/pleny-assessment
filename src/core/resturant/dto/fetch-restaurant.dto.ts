import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FetchRestaurantDto {
  @ApiPropertyOptional({ example: '65f2a8baf1342e1d3c9b33ac', description: 'Restaurant unique ID' })
  @IsString()
  @IsOptional()
  id?: string;

  @ApiPropertyOptional({ example: 'koshary-el-tahrir', description: 'Restaurant unique name (slug)' })
  @IsString()
  @IsOptional()
  unique_name?: string;
}
