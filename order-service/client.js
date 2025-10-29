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

// Create a gRPC client to connect to User Service
const client = new userProto.UserService(
  "localhost:50052",
  grpc.credentials.createInsecure()
);

console.log("🛒 Order Service started");
console.log("📞 Connecting to User Service on port 50052...\n");

// Function to get a single user
function getUserById(userId) {
  return new Promise((resolve, reject) => {
    client.GetUser({ id: userId }, (error, response) => {
      if (error) {
        reject(error);
      } else {
        resolve(response);
      }
    });
  });
}

// Function to get all users
function getAllUsers() {
  return new Promise((resolve, reject) => {
    client.GetAllUsers({}, (error, response) => {
      if (error) {
        reject(error);
      } else {
        resolve(response);
      }
    });
  });
}

// Simulate order processing that needs user information
async function processOrder(userId, orderDetails) {
  try {
    console.log(`\n📦 Processing order for user ID: ${userId}`);
    console.log(`   Order Details: ${orderDetails}`);

    // Get user information from User Service
    const user = await getUserById(userId);

    console.log(`✅ User found: ${user.name} (${user.email})`);
    console.log(`   Role: ${user.role}`);
    console.log(`   ✓ Order processed successfully!\n`);

    return { success: true, user, orderDetails };
  } catch (error) {
    console.error(`❌ Error processing order:`, error.details || error.message);
    return { success: false, error: error.details || error.message };
  }
}

// Main function to demonstrate the microservices communication
async function main() {
  try {
    // Wait a bit to ensure server is ready
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Example 1: Get all users
    console.log("=== Example 1: Get All Users ===");
    const allUsers = await getAllUsers();
    console.log("📋 All Users:");
    allUsers.users.forEach((user) => {
      console.log(`   • ${user.name} (ID: ${user.id}) - ${user.email}`);
    });

    // Example 2: Process orders for different users
    console.log("\n=== Example 2: Process Orders ===");
    await processOrder(1, "2 Laptops, 1 Mouse");
    await processOrder(2, "3 Books, 1 Pen");

    // Example 3: Try to process order for non-existent user
    console.log("=== Example 3: Handle Error ===");
    await processOrder(999, "1 Item");
  } catch (error) {
    console.error("❌ Fatal error:", error.message);
  }
}

// Run the main function
main();
