# Express TypeScript Project Setup Commands

## Project Initialization Commands

### 1. Initialize npm project

```bash
npm init
```

**Description:** Initializes a new Node.js project and creates a `package.json` file. This command prompts you interactively to enter project details (name, version, description, entry point, author, license, etc.).

---

### 2. Install Express.js

```bash
npm install express
```

**Description:** Installs Express.js (version 5.2.1) as a production dependency. Express is a minimal and flexible Node.js web application framework.

---

### 3. Install TypeScript

```bash
npm install -D typescript
```

**Description:** Installs TypeScript (version 5.9.3) as a development dependency. The `-D` flag (same as `--save-dev`) indicates it's only needed during development, not in production.

---

### 4. Install Express Type Definitions

```bash
npm install -D @types/express
```

**Description:** Installs TypeScript type definitions for Express.js (version 5.0.6). This provides IntelliSense, type checking, and autocompletion for Express in TypeScript projects.

---

### 5. Install Node.js 22 TypeScript Configuration

```bash
npm i -D @tsconfig/node22
```

**Description:** Installs the recommended TypeScript configuration preset for Node.js 22. This provides optimized compiler options specifically for Node.js 22 environment, which can be extended in your `tsconfig.json`.

---

### 6. Install CORS

```bash
npm install cors
```

**Description:** Installs CORS (Cross-Origin Resource Sharing) middleware for Express. This allows your API to accept requests from different origins/domains, which is essential for web applications that need to access your API from different URLs.

---

### 7. Install CORS Type Definitions

```bash
npm i -D @types/cors
```

**Description:** Installs TypeScript type definitions for CORS (version 2.8.19). This provides type safety and IntelliSense for CORS configuration options like `origin`, `methods`, `credentials`, and more.

---

## TypeScript Configuration

### 8. Create TypeScript Configuration File

```bash
npx tsc --init
```

**Description:** Creates a `tsconfig.json` file with comprehensive TypeScript compiler options. This command generates a config file with all available options (most commented out) that you can customize for your project.

---

### 9. Configure tsconfig.json

After running `tsc --init`, update the `tsconfig.json` to extend Node.js 22 configuration:

```json
{
  "extends": "@tsconfig/node22/tsconfig.json",
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "ESNext",
    "moduleResolution": "node",
    "target": "ES2022",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "sourceMap": true,
    "declaration": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

---

### 10. Create Source Directory

```bash
mkdir src
```

**Description:** Creates a `src` folder where all TypeScript source files will be stored. The compiled JavaScript files will output to the `dist` folder.

---

### 11. Create TypeScript Entry File

Create `src/index.ts` with your Express server code:

```typescript
import express from "express";
const port = 8000;
const app = express();

app.listen(port, () => console.log(`server is running on: ${port}`));
```

---

### 12. Update Package.json Scripts

Update `package.json` to add build and run scripts:

```json
"main": "dist/index.js",
"scripts": {
  "build": "tsc",
  "start": "node dist/index.js",
  "dev": "tsc && node dist/index.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

---

### 13. Compile TypeScript

```bash
npx tsc
```

**Description:** Compiles all TypeScript files from the `src/` folder into JavaScript files in the `dist/` folder according to `tsconfig.json` settings. This creates the production-ready JavaScript code.

---

## Summary

You have successfully completed:

- ✅ Express.js framework installed
- ✅ TypeScript compiler installed
- ✅ Express type definitions installed
- ✅ Node.js 22 TypeScript configuration preset installed
- ✅ CORS middleware installed
- ✅ CORS type definitions installed
- ✅ TypeScript configuration file created and configured
- ✅ Source directory structure set up
- ✅ Build scripts configured in package.json
- ✅ TypeScript compiled successfully

**Current Status:** Project is fully set up and ready for development!

## Run Your Project

- **`npm run build`** - Compile TypeScript to JavaScript
- **`npm start`** - Build and run the server

## Available Express Types

**Core Types:**

- `Request`, `Response`, `NextFunction`, `Application`, `Router`
- `RequestHandler` - Route handler function
- `ErrorRequestHandler` - Error handling middleware

**CORS Types:**

- `CorsOptions` - Configuration object with properties like `origin`, `methods`, `credentials`, etc.

**Usage Example:**

```typescript
import express, { Request, Response } from "express";
import cors, { CorsOptions } from "cors";

const corsOptions: CorsOptions = {
  origin: "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true,
};

app.use(cors(corsOptions));
```

---

## 📁 Project Architecture & File Structure

```
Express-typescript/
│
├── 📦 node_modules/          # Dependencies
├── 📂 src/                   # TypeScript source files
│   ├── 📂 controllers/       # Business logic handlers
│   │   ├── queryParamsController.ts
│   │   └── pathParamsController.ts
│   │
│   ├── 📂 routes/            # Route definitions
│   │   └── petsRoutes.ts
│   │
│   ├── 📂 data/              # Data models & mock data
│   │   └── pets.ts
│   │
│   └── 📄 index.ts           # Main app entry point
│
├── 📂 dist/                  # Compiled JavaScript output
│   ├── controllers/
│   ├── routes/
│   ├── data/
│   └── index.js
│
├── 📄 package.json           # Project configuration
├── 📄 tsconfig.json          # TypeScript configuration
└── 📄 SETUP_NOTES.md         # This file!
```

---

## 🔄 Request Flow Architecture

### ⭐ Flow Visualization

```
CLIENT REQUEST
    │
    ├──> HTTP GET /pets?species=dog&adopted=true
    │
    ▼
┌─────────────────────────────────────────┐
│   🌐 EXPRESS APP (index.ts)             │
│   Port: 8000                            │
└─────────────────────────────────────────┘
    │
    ├──> ① MIDDLEWARE: app.use(cors())
    │    ✓ Enable CORS for all origins
    │
    ├──> ② ROUTER: app.use("/pets", petRouter)
    │    ✓ Mount petRouter on /pets path
    │
    ▼
┌─────────────────────────────────────────┐
│   🛣️  ROUTER (petsRoutes.ts)            │
│   Base path: /pets                      │
└─────────────────────────────────────────┘
    │
    ├──> Route matching:
    │    • GET /pets/      --> getDataBYQueryParams()
    │    • GET /pets/:id   --> getDataBYPathParams()
    │
    ▼
┌─────────────────────────────────────────┐
│   🎮 CONTROLLER                          │
│   (queryParamsController.ts)            │
└─────────────────────────────────────────┘
    │
    ├──> ① Extract query params from req.query
    │    • species, adopted, minAge, maxAge
    │
    ├──> ② Filter pets array based on params
    │    • Start with all pets
    │    • Apply species filter (if exists)
    │    • Apply adopted filter (if exists)
    │    • Apply minAge filter (if exists)
    │    • Apply maxAge filter (if exists)
    │
    ├──> ③ Send filtered results
    │    • res.json(filteredPets)
    │
    ▼
┌─────────────────────────────────────────┐
│   💾 DATA (pets.ts)                      │
│   • Pet type definition                 │
│   • pets array (mock data)              │
└─────────────────────────────────────────┘
    │
    ▼
RESPONSE SENT TO CLIENT
✓ JSON array of filtered Pet objects
```

### 🔀 Alternative Path: Get Pet by ID

```
CLIENT REQUEST
    │
    ├──> HTTP GET /pets/5
    │
    ▼
EXPRESS APP
    │
    ├──> CORS Middleware ✓
    │
    ├──> Router /pets ✓
    │
    ▼
ROUTER
    │
    ├──> Matches: GET /:id
    │
    ▼
CONTROLLER (pathParamsController.ts)
    │
    ├──> ① Extract id from req.params
    │    • Parse string to number
    │
    ├──> ② Find pet by id in pets array
    │    • pets.find(pet => pet.id === id)
    │
    ├──> ③ Check if found
    │    • ✓ Found: res.json(pet)
    │    • ✗ Not found: res.status(404).json({message})
    │
    ▼
RESPONSE SENT
```

### 🚫 Error Handling Flow

```
CLIENT REQUEST
    │
    ├──> HTTP GET /unknown-route
    │
    ▼
EXPRESS APP
    │
    ├──> CORS Middleware ✓
    │
    ├──> Router /pets
    │    ✗ No match
    │
    ├──> Other routes...
    │    ✗ No match
    │
    ▼
404 ERROR HANDLER (app.use at end of index.ts)
    │
    ├──> Catches all unmatched routes
    │
    ▼
RESPONSE: 404 - "endpoint route not found!"
```

---

## 🏗️ MVC Pattern Implementation

**Model** → `src/data/pets.ts`

- Data structure (Pet type)
- Data storage (pets array)

**Controller** → `src/controllers/`

- `queryParamsController.ts` - Filter logic
- `pathParamsController.ts` - Find by ID logic

**Routes** → `src/routes/petsRoutes.ts`

- Route definitions
- Maps URLs to controller functions

**App** → `src/index.ts`

- Initializes Express
- Applies middleware
- Mounts routers
- Error handling

---

## 🎯 Key Concepts

### Router Mounting

```typescript
app.use("/pets", petRouter);
```

- All routes in `petRouter` are prefixed with `/pets`
- `petRouter.get("/")` becomes `/pets/`
- `petRouter.get("/:id")` becomes `/pets/:id`

### Controller Separation

```typescript
export function getDataBYQueryParams(req, res) { ... }
```

- Controllers contain business logic only
- No route definitions in controllers
- Reusable and testable functions

### Type Safety

```typescript
Request<ParamsType, ResBodyType, ReqBodyType, QueryType>;
Response<DataType>;
```

- Params: Route parameters like `:id`
- Query: Query string params like `?species=dog`
- TypeScript ensures type safety throughout
