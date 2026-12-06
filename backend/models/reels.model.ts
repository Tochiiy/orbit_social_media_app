// reel schema

// Post schema
import mongoose, { Document, Model, Types } from "mongoose";

export interface IComment {
  author: Types.ObjectId;
  message: string;
  createdAt?: Date;
}

export interface IReels extends Document {
  author: Types.ObjectId;
  mediaType?: "image" | "video";
  media?: string;
  caption?: string;
  likes: Types.ObjectId[];
  comments: IComment[];
  createdAt: Date;
  updatedAt: Date;
}

const commentSchema = new mongoose.Schema<IComment>(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const reelsSchema = new mongoose.Schema<IReels>(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mediaType: {
      type: String,
      enum: ["image", "video"],
    },
    media: {
      type: String,
    },
    caption: {
      type: String,
      default: "",
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: [commentSchema],
  },
  { timestamps: true }
);

const Reels: Model<IReels> = mongoose.model<IReels>("Reel", reelsSchema);

export default Reels;