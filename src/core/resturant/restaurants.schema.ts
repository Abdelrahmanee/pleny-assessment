import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Restaurant {
  @Prop({
    type: {
      en: { type: String, required: true },
      ar: { type: String, required: true },
    },
    _id :false,
    required: true,
  })
  name: {
    en: string;
    ar: string;
  };

  @Prop({ type: String, unique: true, required: true })
  unique_name: string

  @Prop({
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number], 
      required: true,
    },
  })
  location: {
    type: string;
    coordinates: number[];
  };

  @Prop({
    type: [String],
    required: true,
    validate: {
      validator: (arr: string[]) => arr.length >= 1 && arr.length <= 3,
      message: 'restaurant must have between 1 and 3 cuisines',
    },
  })
  cuisines: string[];

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }] })
  followers: Types.ObjectId[];
}
export type RestaurantDocument = HydratedDocument<Restaurant>;
export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);
RestaurantSchema.index({ location: '2dsphere' });
