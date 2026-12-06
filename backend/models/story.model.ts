// Story schema
import mongoose, { Document, Model, Types } from "mongoose";

export interface IStory extends Document {
  author: Types.ObjectId;
  mediaType: "image" | "video";
  media: string;
  viewers: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const storySchema = new mongoose.Schema<IStory>(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mediaType: {
      type: String,
      enum: ["image", "video"],
      required: true,
    },
    media: {
      type: String,
      required: true,
    },
    viewers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

// Optional: Automatically delete stories after 24 hours (86400 seconds)
storySchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });

const Story: Model<IStory> = mongoose.model<IStory>("Story", storySchema);

export default Story;