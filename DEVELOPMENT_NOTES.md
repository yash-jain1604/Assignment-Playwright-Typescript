# Development Notes

## Project Setup & Progress

Started working on this test automation project to showcase:
- E2E testing with Playwright (the modern way)
- Database integration with PostgreSQL  
- gRPC client implementation for API testing

Initial setup was straightforward - just needed Node.js and Playwright installed.

## Current Setup
- Node.js v16+ 
- npm for dependencies
- Playwright 1.40.0
- TypeScript 5.3.3

## Running Tests

```bash
# Basic run
npm test

# See the browser while tests run
npm run test:headed

# Use the interactive UI to see what's happening
npm run test:ui

# Debug mode if something breaks
npm run test:debug
```

Specific test files:
```bash
npm test e2e-flow.spec.ts      # UI automation tests (14 cases, 5 browsers = 70 tests)
npm test database.spec.ts      # Database CRUD tests (12 tests)
npm test grpc.spec.ts          # gRPC API tests (14 tests)
```

## Database Setup (Only if using DB tests)

Install PostgreSQL on macOS:
```bash
brew install postgresql
brew services start postgresql
```

Create the database:
```bash
createdb mydatabase
psql -d mydatabase
```

Create a test table:
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  age INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Connection string:
```
postgresql://postgres:mypassword@localhost:5432/mydatabase
```

## gRPC Setup (if needed)

Create proto files in the `protos/` directory. Reference the gRPC documentation for your service definitions.

Example proto file structure:
```protobuf
syntax = "proto3";

service CrudService {
  rpc Create(CreateRequest) returns (User);
  rpc Read(ReadRequest) returns (User);
  rpc Update(UpdateRequest) returns (User);
  rpc Delete(DeleteRequest) returns (DeleteResponse);
}
```

## Project Structure

```
├── pages/              # Page Object Model classes
│   ├── basePage.ts     # Base class with common methods
│   ├── homePage.ts     # Home page interactions
│   ├── cartPage.ts     # Cart page interactions
│   ├── productDetailsPage.ts
│   ├── checkoutPage.ts
│   ├── paymentPage.ts
│   ├── loginPage.ts
│   └── index.ts
├── tests/              # Test files
│   ├── e2e-flow.spec.ts     # Main E2E tests (14 test cases)
│   ├── database.spec.ts     # DB CRUD tests (12 tests)
│   ├── grpc.spec.ts         # gRPC tests (14 tests)
│   ├── product-search.spec.ts
│   └── cart.spec.ts
├── utils/              # Helpers and utilities
│   ├── databaseHelper.ts    # PostgreSQL wrapper
│   ├── grpcHelper.ts        # gRPC client wrapper
│   ├── testData.ts          # Test constants and selectors
│   └── assertionHelper.ts   # Common assertion methods
├── protos/             # gRPC proto files (optional)
└── playwright.config.ts # Playwright configuration
```

## Key Features

### E2E Testing
- 14 different test cases covering the full user journey
- Page Object Model pattern for maintainability
- Multi-browser support (Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari)
- Total 70 test variations across all browsers

### Database Testing
- PostgreSQL integration with connection pooling
- CRUD operations (Create, Read, Update, Delete)
- Conditional queries
- Raw SQL execution
- Transaction support

### gRPC Testing  
- Unary RPC calls
- Server streaming
- Client streaming
- Bidirectional streaming
- CRUD client wrapper for easy usage

## Notes
- Tests run in headless mode by default
- Failed tests generate screenshots and videos (see playwright-report/)
- All database operations are wrapped with error handling
- gRPC client manages connections automatically
