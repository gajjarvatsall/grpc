# Simple gRPC Microservices Example 🚀

A very simple example of two microservices communicating using gRPC with Node.js.

## 📋 Project Structure

```
grpc/
├── proto/
│   └── user.proto          # Protocol Buffer definition
├── user-service/
│   ├── package.json
│   └── server.js           # gRPC Server (Microservice 1)
└── order-service/
    ├── package.json
    └── client.js           # gRPC Client (Microservice 2)
```

## 🎯 What This Does

**Service 1: User Service (gRPC Server)**

- Provides user information
- Exposes two RPC methods:
  - `GetUser`: Get a single user by ID
  - `GetAllUsers`: Get all users

**Service 2: Order Service (gRPC Client)**

- Processes orders and needs user information
- Calls User Service to get user details
- Demonstrates inter-service communication

## 🔧 Setup & Installation

### 1. Install Dependencies for User Service

```bash
cd user-service
npm install
```

### 2. Install Dependencies for Order Service

```bash
cd ../order-service
npm install
```

## 🚀 Running the Services

### Step 1: Start User Service (Terminal 1)

```bash
cd user-service
node server.js
```

You should see:

```
🚀 User Service (gRPC Server) started on port 50052
📡 Listening for requests...
```

### Step 2: Start Order Service (Terminal 2)

In a new terminal:

```bash
cd order-service
node client.js
```

You should see the Order Service making gRPC calls to User Service!

## 📖 How It Works

### 1. Protocol Buffers (`proto/user.proto`)

Defines the service contract:

- Service methods (GetUser, GetAllUsers)
- Request/Response message types
- Data types for each field

### 2. User Service (gRPC Server)

- Loads the .proto file
- Implements the RPC methods
- Starts a server on port 50051
- Responds to client requests

### 3. Order Service (gRPC Client)

- Loads the same .proto file
- Creates a client connection
- Calls User Service methods
- Processes the responses

## 🎓 Key Concepts Demonstrated

### Benefits of gRPC:

✅ **Strongly Typed Contracts**: Protocol Buffers define clear service contracts
✅ **Efficient Communication**: Binary serialization (faster than JSON)
✅ **Language Agnostic**: Services can be written in different languages
✅ **Automatic Code Generation**: Proto files generate client/server code
✅ **Built-in Error Handling**: Standard error codes and status messages

### Communication Flow:

```
Order Service (Client)  →  [gRPC Call]  →  User Service (Server)
                       ←  [Response]   ←
```

## 🧪 Test Examples

The Order Service demonstrates:

1. **Get all users** - Retrieve list of all users
2. **Process orders** - Get user info for order processing
3. **Error handling** - Handle non-existent user IDs

## 📝 Modifying the Services

### Add a New RPC Method:

1. Update `proto/user.proto` with new method
2. Implement the method in `user-service/server.js`
3. Call the method from `order-service/client.js`

### Add More Data Fields:

1. Add fields to messages in `proto/user.proto`
2. Update mock data in `user-service/server.js`

## 🔍 What Makes This Simple?

- ✅ No database setup needed (uses mock data)
- ✅ No authentication/security (for learning purposes)
- ✅ Clear, commented code
- ✅ Only 2 services with simple operations
- ✅ Easy to understand Protocol Buffer definition

## 🎯 Learning Outcomes

After running this example, you'll understand:

1. How to define service contracts with Protocol Buffers
2. How to implement a gRPC server
3. How to create a gRPC client
4. How microservices communicate via gRPC
5. The benefits of gRPC over REST APIs

---

**Happy Learning! 🎉**
