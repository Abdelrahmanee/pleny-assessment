import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiQuery, ApiCreatedResponse, ApiBadRequestResponse, ApiInternalServerErrorResponse, ApiNotFoundResponse, ApiOkResponse } from '@nestjs/swagger';
import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto, LocationDto } from './dto/create-restaurant.dto';
import { FetchRestaurantDto } from './dto/fetch-restaurant.dto';
import { FetchRestaurantsDto } from './dto/cuisines-fillters.dto';
import { ApiResponse as CustomApiResponse } from 'src/common/dto/api-response.dto';
import { Restaurant } from './restaurants.schema';

@ApiTags('Restaurants')
@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) { }

  @Post()
  @ApiOperation({ summary: 'Create a new restaurant' })
  @ApiCreatedResponse({
    description: 'Restaurant created successfully',
    type: CustomApiResponse,
  })
  @ApiBadRequestResponse({
    description: 'Invalid input data',
  })
  @ApiInternalServerErrorResponse({
    description: 'Something went wrong while creating restaurant',
  })
  async createRestaurant(
    @Body() dto: CreateRestaurantDto,
  ): Promise<CustomApiResponse<Restaurant>> {
    const restaurant = await this.restaurantsService.create(dto);
    return new CustomApiResponse(true, 'Restaurant created successfully', restaurant);
  }

  @Get()
  @ApiOperation({ summary: 'List all restaurants with optional cuisine filter' })
  @ApiOkResponse({
    description: 'Restaurants fetched successfully',
    type: CustomApiResponse,
  })
  @ApiBadRequestResponse({
    description: 'Invalid cuisine filter',
  })
  @ApiInternalServerErrorResponse({
    description: 'Something went wrong while fetching restaurants',
  })
  async getAllRestaurants(
    @Query() query: FetchRestaurantsDto,
  ): Promise<CustomApiResponse<Restaurant[]>> {
    const restaurants = await this.restaurantsService.findAllRestaurants(query);
    return new CustomApiResponse(true, 'Restaurants fetched successfully', restaurants);
  }

  @Get('details')
  @ApiOperation({ summary: 'Get a specific restaurant by ID or unique_name' })
  @ApiQuery({
    name: 'id',
    description: 'The ID of the restaurant',
    type: String,
    required: false,
  })
  @ApiQuery({
    name: 'unique_name',
    description: 'The unique name of the restaurant',
    type: String,
    required: false,
  })
  @ApiCreatedResponse({
    description: 'Restaurant fetched successfully',
    type: CustomApiResponse,
  })
  @ApiBadRequestResponse({
    description: 'You must provide either id or unique_name',
  })
  @ApiNotFoundResponse({
    description: 'Restaurant not found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Something went wrong while fetching restaurant',
  })
  async getRestaurant(
    @Query() dto: FetchRestaurantDto,
  ): Promise<CustomApiResponse<Restaurant>> {
    const restaurant = await this.restaurantsService.fetchSpecificRestaurant(dto);
    return new CustomApiResponse(true, 'Restaurant fetched successfully', restaurant);
  }

  @Get('near-by-restaurants')
  @ApiOperation({ summary: 'List all near by restaurants' })
  @ApiOkResponse({
    description: 'Restaurants fetched successfully',
    type: CustomApiResponse,
  })
  @ApiInternalServerErrorResponse({
    description: 'Something went wrong while fetching restaurants',
  })
  async findNearbyRestaurants(
    @Query() query: LocationDto,
  ): Promise<CustomApiResponse<Restaurant[]>> {
    const restaurants = await this.restaurantsService.findNearbyRestaurants(query);
    return new CustomApiResponse(true, 'Restaurants in 1 km near by are fetched successfully', restaurants);
  }





}