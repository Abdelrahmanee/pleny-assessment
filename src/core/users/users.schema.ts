import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { Restaurant } from "../resturant/restaurants.schema";



@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  full_name: string;

  @Prop({ type: [String], required: true, })
  favorite_cuisines: string[];

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Restaurant' }] })
  following: Types.ObjectId[];
}
export type UserDocument =HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);
