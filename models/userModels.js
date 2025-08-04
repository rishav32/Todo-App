import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
   email:{type:String, unique:true},
  password: { type: String, required: true },
   role: { type: String, enum: ['admin', 'manager', 'user'], default: 'user' },
  refreshToken: { type: String }
});

export default mongoose.model("User", userSchema);


