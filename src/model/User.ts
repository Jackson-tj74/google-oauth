
import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  googleId: string;
  name: string;
  email?: string;
  picture?: string;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  googleId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String },
  picture: { type: String },
});

export default mongoose.model<IUser>("User", UserSchema);
