const FileRecord = require("../models/FileRecord");
const { hashFileChunk } = require("../utils/cryptoUtils");
exports.uploadFile = async (req, res) => { if (!req.file) return res.status(400).json({ error: "No file provided" });
const chunkHash = hashFileChunk(req.file.buffer);
const record = await FileRecord.create({ owner: req.user.id, originalName: req.file.originalname, sizeBytes: req.file.size, mimeType: req.file.mimetype, chunkHash });
res.status(201).json(record); };
exports.listFiles = async (req, res) => { const files = await FileRecord.find({ owner: req.user.id }); res.json(files); };
exports.deleteFile = async (req, res) => { await FileRecord.deleteOne({ _id: req.params.id, owner: req.user.id }); res.json({ success: true }); };
