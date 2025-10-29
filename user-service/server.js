const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

// Load the proto file
const PROTO_PATH = path.join(__dirname, "../proto/user.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const userProto = grpc.loadPackageDefinition(packageDefinition).user;

// Mock database of users
const users = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Manager" },
];

// Implement the GetUser RPC method
function getUser(call, callback) {
  const userId = call.request.id;
  const user = users.find((u) => u.id === userId);

  if (user) {
    console.log(`✅ GetUser called for ID: ${userId}`);
    callback(null, user);
  } else {
    console.log(`❌ User not found for ID: ${userId}`);
    callback({
      code: grpc.status.NOT_FOUND,
      details: `User with ID ${userId} not found`,
    });
  }
}

// Implement the GetAllUsers RPC method
function getAllUsers(call, callback) {
  console.log("✅ GetAllUsers called");
  callback(null, { users: users });
}

// Start the gRPC server
function main() {
  const server = new grpc.Server();

  // Add the UserService to the server
  server.addService(userProto.UserService.service, {
    GetUser: getUser,
    GetAllUsers: getAllUsers,
  });

  const PORT = "0.0.0.0:50052";
  server.bindAsync(
    PORT,
    grpc.ServerCredentials.createInsecure(),
    (error, port) => {
      if (error) {
        console.error("❌ Failed to start server:", error.message);

        if (error.message.includes("EADDRINUSE")) {
          console.log("\n💡 Port 50052 is already in use!");
          console.log("To fix this, run one of these commands:\n");
          console.log(
            "   Kill process on port: lsof -ti :50052 | xargs kill -9"
          );
          console.log("   Or restart your terminal and try again\n");
        }

        process.exit(1);
      }
      console.log("🚀 User Service (gRPC Server) started on port", port);
      console.log("📡 Listening for requests...\n");
    }
  );

  // Graceful shutdown
  process.on("SIGINT", () => {
    console.log("\n\n🛑 Shutting down server gracefully...");
    server.tryShutdown(() => {
      console.log("✅ Server stopped");
      process.exit(0);
    });
  });

  process.on("SIGTERM", () => {
    console.log("\n\n🛑 Shutting down server gracefully...");
    server.tryShutdown(() => {
      console.log("✅ Server stopped");
      process.exit(0);
    });
  });
}

main();
