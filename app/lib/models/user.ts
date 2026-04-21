import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  otp?: string;
  otpExpiry?: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },

    // ✅ FIX: lowercase emails always
    email: { 
      type: String, 
      unique: true, 
      required: true,
      lowercase: true,
      trim: true
    },

    password: { type: String, required: true },
    otp: { type: String },
    otpExpiry: { type: Date },
  },
  { timestamps: true }
);

export default models.User || model<IUser>("User", UserSchema);