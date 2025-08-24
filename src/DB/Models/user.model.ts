import mongoose, { Document, Schema } from "mongoose";

export enum GenderEnum {
  male = "male",
  female = "female",
}

export enum RoleEnum {
  user = "user",
  admin = "admin",
}

export enum ProviderEnum {
  System = "System",
  Google = "Google",
}

// Define User interface (TS typing)
export interface IUser extends Document {
  firstName: string;
  lastName: string;
  password?: string;
  email: string;
  gender: GenderEnum;
  phone?: string;
  role: RoleEnum;
  provider: ProviderEnum;
  confirmEmail?: Date;
  picture?: string;
  fullName: string; // virtual
}

// Schema definition
const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 20,
    },
    lastName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 20,
    },
    password: {
      type: String,
      required: function (this: IUser) {
        return this.provider === ProviderEnum.System;
      },
    },
    email: { type: String, required: true, unique: true },
    gender: {
      type: String,
      enum: {
        values: Object.values(GenderEnum),
        message: `gender only accepts ${Object.values(GenderEnum)}`,
      },
      default: GenderEnum.male,
    },
    phone: {
      type: String,
      required: function (this: IUser) {
        return this.provider === ProviderEnum.System;
      },
    },
    role: {
      type: String,
      enum: {
        values: Object.values(RoleEnum),
        message: `role only accepts ${Object.values(RoleEnum)}`,
      },
      default: RoleEnum.user,
    },
    provider: {
      type: String,
      enum: {
        values: Object.values(ProviderEnum),
        message: `provider only accepts ${Object.values(ProviderEnum)}`,
      },
      default: ProviderEnum.System,
    },
    confirmEmail: { type: Date },
    picture: { type: String },
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
  }
);

// Virtual fullName
userSchema
  .virtual("fullName")
  .set(function (this: IUser, value: string) {
    const [firstName, lastName] = value.split(" ") || [];
    this.set({ firstName, lastName });
  })
  .get(function (this: IUser) {
    return `${this.firstName} ${this.lastName}`;
  });

// Model export
export const UserModel =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

UserModel.syncIndexes();
