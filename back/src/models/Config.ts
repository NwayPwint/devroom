import { Schema, model } from "mongoose";
import { timeStamp } from "node:console";

const configSchema = new Schema(
  {
    key: { type: String, required: true },
    url: { type: String, required: true },
  },
  { timestamps: true },
);

export const Config = model("Config", configSchema);
