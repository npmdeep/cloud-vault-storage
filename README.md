# Cloud Vault Storage

Secure cloud storage microservice featuring encrypted file chunking, JWT authentication, and role-based access control.

## Architecture

This project is built using Express.js MVC architecture with MongoDB persistence and Multer file buffer processing.

### Key Features
- JWT Auth token verification middleware
- SHA-256 chunk checksum verification
- Memory buffer file ingestion pipeline
- Role-based authorization layers
- DELETE endpoint for file eviction

## Setup Instructions

1. Clone repository
2. Run npm install
3. Configure .env with MONGO_URI and JWT_SECRET
4. Start server with npm start
