import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from './users.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { RestaurantsService } from '../resturant/restaurants.service';
import { RestaurantDocument } from '../resturant/restaurants.schema';
import { AddRestaurantToFollowingListDto } from './dto/add-user-to-following-list.dto';
import { UserIdDto } from './dto/user-id.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private restaurantService: RestaurantsService
  ) { }

  async create(user: CreateUserDto): Promise<UserDocument> {
    try {
      return this.userModel.create(user);
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      console.error('Error fetching restaurant:', error.message);
      throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
    }
  }

  async findAllUsers(): Promise<UserDocument[]> {
    try {

      return this.userModel.find().exec();
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      console.error('Error fetching restaurant:', error.message);
      throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
    }
  }
  async findUserById({ userId }: UserIdDto): Promise<UserDocument> {
    try {

      const user: UserDocument | null = await this.userModel.findById(userId)
      if (!user) throw new NotFoundException(`User with id : ${userId} not found `)

      return user
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      console.error('Error fetching restaurant:', error.message);
      throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
    }
  }

  async addRestaurantToFollowingList(addRestaurantToFollowingListDto: AddRestaurantToFollowingListDto): Promise<{ message: string }> {

    try {
      const { restaurantId, userId } = addRestaurantToFollowingListDto


      const restaurant: RestaurantDocument | null = await this.restaurantService.fetchSpecificRestaurant({ id: restaurantId });
      if (!restaurant) throw new NotFoundException(`Restaurant with id : ${restaurantId} not found `)

      const user: UserDocument | null = await this.findUserById({ userId })
      if (!user) throw new NotFoundException(`User with id : ${userId} not found `)

      if (user.following.includes(new Types.ObjectId(restaurantId))) {
        throw new BadRequestException('Restaurant is already in following list');
      }
      user.following.push(new Types.ObjectId(restaurantId));
      restaurant.followers.push(new Types.ObjectId(userId));

      await Promise.all([user.save(), restaurant.save()]);

      return { message: "restaurant added to following list." };
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      console.error('Error fetching restaurant:', error.message);
      throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
    }
  }




  async fetchRestaurantRecommendations({ userId }: UserIdDto) {
    const user = await this.userModel.findById(userId);
    console.log(user)
    if (!user) {
      throw new NotFoundException('Invalid userId');
    }

    const favorite_cuisines = user.favorite_cuisines;
    if (!favorite_cuisines || favorite_cuisines.length === 0) {
      throw new BadRequestException('User has no favorite cuisines');
    }

    const res = await this.userModel.aggregate([
      {
        $match : {
          _id : {$ne : user._id},
          favorite_cuisines : {$in : favorite_cuisines}
        },
      },
      {
        $lookup : {
          from : 'restaurants', 
          localField : 'following',
          foreignField:'_id',
          as : 'followedRestaurants'
        }
      },
      {
        $group: {
          _id: null,
          users :{$push : {_id : '$_id' ,full_name : '$full_name' , favorite_cuisines : '$favorite_cuisines'}},
          allRestaurants:{$push : '$followedRestaurants'}
        }
        
      },
      {
        $project: {
          users : 1,
          restaurants : {$reduce: {input: '$allRestaurants' , initialValue:[] , in : {$setUnion:['$$value' , '$$this']}}}
        }
      }
    ])

    if (!res.length) {
      throw new NotFoundException('No users with the same favorite cuisines found');
    }

    const { users, restaurants } = res[0];

    return {
      users,
      restaurants,
    };
  }



}
