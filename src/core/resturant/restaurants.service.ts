import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateRestaurantDto, LocationDto } from './dto/create-restaurant.dto';
import { Restaurant, RestaurantDocument } from './restaurants.schema';
import slugify from 'slugify';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FetchRestaurantDto } from './dto/fetch-restaurant.dto';
import { FetchRestaurantsDto } from './dto/cuisines-fillters.dto';

@Injectable()
export class RestaurantsService {

    constructor(
        @InjectModel(Restaurant.name) private restaurantModel: Model<RestaurantDocument>,
    ) { }


    async create(dto: CreateRestaurantDto): Promise<Restaurant> {
        try {
            const slug = slugify(dto.name.en, { lower: true, strict: true });
            const uniqueName = `${slug}-${Date.now()}`;

            const newRestaurant = await this.restaurantModel.create({
                name: { en: dto.name.en, ar: dto.name.en },
                location: dto.location,
                cuisines: dto.cuisines,
                unique_name: uniqueName,
            });

            return newRestaurant;
        }
        catch (error) {
            if (error instanceof BadRequestException || error instanceof NotFoundException) {
                throw error;
            }
            console.error('Error fetching restaurant:', error.message);
            throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
        }
    }


    async findAllRestaurants({ cuisines }: FetchRestaurantsDto): Promise<RestaurantDocument[]> {
        try {

            const filter: any = {};

            if (cuisines && cuisines.length > 0) {
                filter.cuisines = { $in: cuisines };
            }

            return this.restaurantModel.find(filter).exec();
        } catch (error) {
            if (error instanceof BadRequestException || error instanceof NotFoundException) {
                throw error;
            }
            console.error('Error fetching restaurant:', error.message);
            throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
        }
    }


    async fetchSpecificRestaurant(dto: FetchRestaurantDto): Promise<RestaurantDocument> {
        try {

            const { id, unique_name } = dto;

            if (!id && !unique_name) {
                throw new BadRequestException('You must provide either id or unique_name');
            }

            let query = {};
            if (id) query = { _id: id };
            else if (unique_name) query = { unique_name };

            const restaurant = await this.restaurantModel.findOne(query).exec();
            if (!restaurant) throw new NotFoundException('Restaurant not found');

            return restaurant;
        } catch (error) {
            if (error instanceof BadRequestException || error instanceof NotFoundException) {
                throw error;
            }
            console.error('Error fetching restaurant:', error.message);
            throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
        }
    }


    async findNearbyRestaurants(location: LocationDto) {
        try {
            const { coordinates, type } = location

            const nearByRestaurants = await this.restaurantModel.find({
                location: {
                    $near: {
                        $geometry: {
                            type,
                            coordinates
                        },
                        $maxDistance: 1000
                    }
                }
            })

            return nearByRestaurants
        }
        catch (error) {
            if (error instanceof BadRequestException || error instanceof NotFoundException) {
                throw error;
            }
            console.error('Error fetching restaurant:', error.message);
            throw new InternalServerErrorException('Something went wrong while fetching restaurant.');
        }
    }


}
