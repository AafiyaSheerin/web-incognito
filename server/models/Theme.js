import mongoose from "mongoose";

const themeSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true }, // e.g. "01"
  name: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true }, // lucide-react icon name
  active: { type: Boolean, default: true },
});

export default mongoose.model("Theme", themeSchema);
