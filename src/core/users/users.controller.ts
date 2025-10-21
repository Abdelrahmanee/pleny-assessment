import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse as SwaggerResponse, ApiBody, ApiParam, ApiNotFoundResponse, ApiOkResponse, ApiInternalServerErrorResponse, ApiCreatedResponse, ApiBadRequestResponse } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AddRestaurantToFollowingListDto } from './dto/add-user-to-following-list.dto';
import { UserIdDto } from './dto/user-id.dto';
import { ApiResponse } from 'src/common/dto/api-response.dto';
import { User } from './users.schema';
import { Restaurant } from '../resturant/restaurants.schema';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: CreateUserDto })
  @ApiCreatedResponse({
    description: 'User created successfully',
    type: ApiResponse,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected server error',
    schema: {
      example: {
        statusCode: 500,
        message: 'Something went wrong while fetching restaurant.',
        error: 'Internal Server Error',
      },
    },
  })
  async create(@Body() dto: CreateUserDto): Promise<ApiResponse<User>> {
    const user = await this.usersService.create(dto);
    return new ApiResponse(true, 'User created successfully', user);
  }

  @Get()
  @ApiOperation({ summary: 'Fetch all users' })
  @ApiOkResponse({
    description: 'Users fetched successfully',
    type: ApiResponse,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected server error',
    schema: {
      example: {
        statusCode: 500,
        message: 'Something went wrong while fetching restaurant.',
        error: 'Internal Server Error',
      },
    },
  })
  async findAll(): Promise<ApiResponse<User[]>> {
    const users = await this.usersService.findAllUsers();
    return new ApiResponse(true, 'Users fetched successfully', users);
  }



  

  @Post('add-restaurant-to-following')
  @ApiOperation({ summary: 'Add restaurant to user following list' })
  @ApiBody({ type: AddRestaurantToFollowingListDto })
  @ApiOkResponse({
    description: 'Restaurant added to following list successfully',
    type: ApiResponse,
  })
  @ApiBadRequestResponse({
    description: 'Invalid userId or restaurantId',
  })
  @ApiNotFoundResponse({
    description: 'User or restaurant not found',
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected server error',
    schema: {
      example: {
        statusCode: 500,
        message: 'Something went wrong while fetching restaurant.',
        error: 'Internal Server Error',
      },
    },
  })
  async addRestaurantToFollowing(
    @Body() dto: AddRestaurantToFollowingListDto,
  ): Promise<ApiResponse<{ message: string }>> {
    const result = await this.usersService.addRestaurantToFollowingList(dto);
    return new ApiResponse(true, 'Restaurant added to following list successfully', result);
  }





  @Get('get-restaurants-recomendation:userId')
  @ApiOperation({ summary: 'fetch restaurants-recomendation' })
  @ApiParam({ name: 'userId', type: String, description: 'User ID that you want to fetch' })
  @ApiOkResponse({
    description: 'Restaurant recommendations fetched successfully',
    type: ApiResponse,
  })
  @ApiBadRequestResponse({
    description: 'user has no favorite cuisines',
  })
  @ApiNotFoundResponse({
    description: `Invalid userId `,
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected server error',
    schema: {
      example: {
        statusCode: 500,
        message: 'Something went wrong while fetching restaurant.',
        error: 'Internal Server Error',
      },
    },
  })
  async fetchRestaurantRecommendations(
    @Param() dto: UserIdDto,
  ):Promise<ApiResponse<{ users: User[]; restaurants: Restaurant[] }>> {
    console.log(dto.userId)
    const result = await this.usersService.fetchRestaurantRecommendations(dto);
    return new ApiResponse(true, 'Restaurant recommendations fetched successfully', result);
  }

  @Get(':userId')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({
    name: 'userId',
    type: String,
    description: 'User ID that you want to fetch',
  })
  @ApiOkResponse({
    description: 'User fetched successfully',
    type: ApiResponse,
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      example: {
        statusCode: 404,
        message: 'User with id : 123 not found',
        error: 'Not Found',
      },
    },
  })
  @ApiInternalServerErrorResponse({
    description: 'Unexpected server error',
    schema: {
      example: {
        statusCode: 500,
        message: 'Something went wrong while fetching restaurant.',
        error: 'Internal Server Error',
      },
    },
  })
  async findById(@Param() dto: UserIdDto): Promise<ApiResponse<User>> {
    const user = await this.usersService.findUserById(dto);
    return new ApiResponse(true, 'User fetched successfully', user);
  }


}
