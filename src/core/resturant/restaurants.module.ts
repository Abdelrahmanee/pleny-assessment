import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RestaurantsService } from './restaurants.service';
import { RestaurantsController } from './restaurants.controller';
import { Restaurant, RestaurantSchema } from './restaurants.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Restaurant.name, schema: RestaurantSchema } , 
    ]),
  ],
  providers: [RestaurantsService],
  controllers: [RestaurantsController],
  exports : [RestaurantsService]

})
export class ResturantModule { }
