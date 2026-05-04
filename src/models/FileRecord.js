const mongoose = require("mongoose");
const fileSchema = new mongoose.Schema({ owner: mongoose.Schema.Types.ObjectId, originalName: String, sizeBytes: Number, mimeType: String, chunkHash: String, createdAt: { type: Date, default: Date.now } });
module.exports = mongoose.model("FileRecord", fileSchema);
