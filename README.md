# Product API

A robust RESTful API built with NestJS for managing products and file attachments with comprehensive testing and monitoring capabilities.

## 📋 Project Overview

This project provides a complete backend solution for product management with the following core functionalities:

- **Product Management**: Full CRUD operations for products with validation
- **File Attachments**: Upload and organize files with hierarchical structure
- **Request Tracing**: Unique request ID tracking for debugging and monitoring
- **Response Transformation**: Standardized API response format
- **Error Handling**: Global exception handling with proper error responses
- **Comprehensive Testing**: Unit tests with high coverage
- **API Documentation**: Interactive Swagger/OpenAPI documentation

## 🛠️ Technologies & Libraries

### Core Framework
- **NestJS** (v11.0.1) - Progressive Node.js framework
- **TypeScript** (v5.7.3) - Type-safe JavaScript
- **Node.js** - Runtime environment

### Database & ORM
- **PostgreSQL** - Primary database
- **TypeORM** (v0.3.27) - Object-Relational Mapping
- **Docker** - Database containerization

### Validation & Documentation
- **Class Validator** (v0.14.2) - Input validation
- **Class Transformer** (v0.5.1) - Data transformation
- **Swagger/OpenAPI** (v11.2.0) - API documentation

### File Handling
- **Multer** (v2.0.2) - File upload middleware
- **UUID** (v13.0.0) - Unique identifier generation

### Testing
- **Jest** (v30.2.0) - Testing framework
- **Supertest** (v7.0.0) - HTTP assertions
- **@nestjs/testing** (v11.1.6) - NestJS testing utilities

### Development Tools
- **ESLint** (v9.18.0) - Code linting
- **Prettier** (v3.4.2) - Code formatting
- **Nodemon** - Development auto-reload

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- Docker & Docker Compose
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd oven
```

### 2. Setup Database
```bash
# Start PostgreSQL with Docker
docker-compose -f docker-compose-postgres.yaml up -d
```

### 3. Install Dependencies
```bash
cd product-api
npm install
```

### 4. Environment Configuration
Create `.env` file in `product-api` directory:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=product_db

# Application Configuration
PORT=3000
NODE_ENV=development
```

### 5. Build & Run

#### Development Mode
```bash
npm run start:dev
```

#### Production Build
```bash
npm run build
npm run start:prod
```

#### Debug Mode
```bash
npm run start:debug
```

### 6. Verify Installation
- API: http://localhost:3000/api
- Swagger Documentation: http://localhost:3000/docs
- Health Check: http://localhost:3000/api/health-check

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Watch Mode
```bash
npm run test:watch
```

### Coverage Report
```bash
npm run test:cov
```

### End-to-End Tests
```bash
npm run test:e2e
```

## ✨ Implemented Features

### ✅ Core Features

#### 1. **Product Management API**
- **POST** `/api/products` - Create new product
- **GET** `/api/products` - List all products
- **GET** `/api/products/:id` - Get product by ID
- **PATCH** `/api/products/:id` - Update product
- **DELETE** `/api/products/:id` - Delete product

**Product Schema:**
```typescript
{
  id: string (UUID)
  name: string
  code: string (unique)
  description?: string
  price: number
  created_at: Date
  updated_at: Date
}
```

#### 2. **File Attachment System**
- **POST** `/api/attachments/:id` - Upload file for product
- Hierarchical file organization
- Multiple file format support
- Automatic directory creation
- File metadata tracking

**Features:**
- Path-based organization (`/images/products/thumbnails/`)
- Unique file naming
- Size and MIME type tracking
- Tree structure JSON representation

#### 3. **Request Tracing Middleware**
- Automatic request ID generation (UUID v4)
- Header-based request ID propagation
- Request/response logging
- Cross-service tracing support

#### 4. **Response Transformation**
- Standardized success response format
- Consistent error response structure
- HTTP method-specific messages
- Status code mapping

**Response Formats:**
```typescript
// Success Response
{
  status: "success",
  statusCode: 200,
  message: "Data retrieved successfully",
  data: { ... }
}

// Error Response
{
  status: "error",
  statusCode: 404,
  message: "Resource not found",
  error: "NotFoundException"
}
```

#### 5. **Comprehensive Testing**
- **47 Unit Tests** across all modules
- Controller testing with mocked services
- Service testing with mocked repositories
- Edge case and error scenario coverage
- File operation testing with mocked filesystem

**Test Coverage:**
- ProductsController: 13 tests
- ProductsService: 8 tests
- AttachmentsController: 4 tests
- AttachmentsService: 7 tests
- TreeNode Utility: 15 tests

#### 6. **API Documentation**
- Interactive Swagger UI
- Comprehensive endpoint documentation
- Request/Response schema definitions
- Example payloads and responses

#### 7. **Global Exception Handling**
- Centralized error processing
- HTTP exception handling
- Unknown error catching
- Structured error responses

#### 8. **Database Integration**
- PostgreSQL with TypeORM
- Entity relationship mapping
- Migration support
- Connection pooling

#### 9. **Input Validation**
- DTO-based request validation
- Type safety enforcement
- Automatic error responses
- Custom validation rules

#### 10. **File Tree Structure**
- Hierarchical file organization
- JSON representation of directory structure
- Path depth limiting (MAX_FOLDER_DEPTH: 10)
- Cross-platform path handling

### 🔧 Architecture Features

#### 1. **Modular Structure**
```
src/
├── common/           # Shared utilities
│   ├── filters/      # Exception filters
│   ├── interceptors/ # Response transformers
│   ├── interfaces/   # Type definitions
│   └── middleware/   # Request processing
├── config/           # Configuration modules
├── modules/          # Feature modules
│   ├── products/     # Product management
│   └── attachments/  # File handling
└── utils/            # Utility functions
```

#### 2. **Type Safety**
- Comprehensive TypeScript interfaces
- Strict type checking
- DTO validation
- Entity type definitions

#### 3. **Error Resilience**
- Graceful error handling
- Database connection failure recovery
- File system error management
- Validation error responses

## ❌ Features Not Implemented

### 1. **User Authentication & Authorization**
**Why not implemented:** 
- Project focused on core API functionality
- Would require additional complexity for JWT, sessions, role management
- Authentication is typically integrated with existing systems

### 2. **Product Search & Filtering**
**Why not implemented:**
- Time constraints for implementing search indexing
- Would require additional database optimization
- Basic product listing is provided as foundation

### 3. **Product Categories/Tags**
**Why not implemented:**
- Focused on core product entity structure
- Category management would require additional tables and relationships
- Can be easily added as future enhancement

### 4. **Rate Limiting**
**Why not implemented:**
- Development environment doesn't require rate limiting
- Would typically be handled at API Gateway level in production
- Can be added with express-rate-limit if needed

### 5. **Caching Layer**
**Why not implemented:**
- Simple API doesn't require caching optimization yet
- Would add complexity without immediate benefit
- Redis integration can be added when performance becomes critical

### 6. **Background Job Processing**
**Why not implemented:**
- Current features don't require asynchronous processing
- Would need queue system (Bull, Agenda) for complex workflows
- File processing is synchronous and fast enough

### 7. **Advanced File Management**
**Why not implemented:**
- Basic file upload covers requirements
- Advanced features (thumbnails, compression, CDN) need additional services
- Cloud storage integration would require provider-specific implementation

### 8. **Soft Delete**
**Why not implemented:**
- Hard delete provides cleaner data management for demo
- Soft delete requires additional complexity and database design
- Can be implemented by adding `deleted_at` timestamp field

## 📁 Project Structure

```
oven/
├── product-api/              # Main API application
│   ├── src/
│   │   ├── common/          # Shared components
│   │   ├── config/          # Configuration
│   │   ├── modules/         # Feature modules
│   │   ├── utils/           # Utilities
│   │   └── main.ts          # Application entry
│   ├── test/                # E2E tests
│   ├── uploads/             # File storage
│   └── package.json
├── db/                      # Database files
├── docker-compose-postgres.yaml
└── README.md
```

## 🚦 API Endpoints

### Products
- `POST /api/products` - Create product
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Attachments
- `POST /api/attachments/:id` - Upload file

### Health Check
- `GET /api/health-check` - Application status

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create Pull Request

## 📄 License

This project is licensed under the UNLICENSED License.

## 🔗 Related Documentation

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [Swagger/OpenAPI](https://swagger.io/docs/)
- [Jest Testing Framework](https://jestjs.io/docs/getting-started)