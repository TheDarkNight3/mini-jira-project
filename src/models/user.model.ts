import { Schema, model, Document } from "mongoose";

export type UserRole = "admin" | "member";
export type UserStatus = "pending" | "active";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  comparePassword(plainPassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    role: {
      type: String,
      enum: ["admin", "member"],
      default: "member"
    },
    status: {
      type: String,
      enum: ["pending", "active"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default model<IUser>("User", userSchema);