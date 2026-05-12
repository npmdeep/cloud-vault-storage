const crypto = require("crypto");
exports.hashFileChunk = (buffer) => crypto.createHash("sha256").update(buffer).digest("hex");
exports.verifyChecksum = (buffer, hash) => exports.hashFileChunk(buffer) === hash;
