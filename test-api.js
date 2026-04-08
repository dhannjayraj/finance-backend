#!/usr/bin/env node

/**
 * Quick Test Script for Finance Backend API
 * Run with: node test-api.js
 */

const https = require("https");

const BASE_URL = "http://localhost:3000";
let adminToken = "";

function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        try {
          const response = JSON.parse(body);
          resolve({ status: res.statusCode, data: response });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on("error", reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function testEndpoint(name, options, expectedStatus = 200) {
  console.log(`\n🧪 Testing ${name}...`);
  try {
    const response = await makeRequest(options);
    if (response.status === expectedStatus) {
      console.log(`✅ ${name} - PASSED (${response.status})`);
      return response;
    } else {
      console.log(`❌ ${name} - FAILED (${response.status})`);
      console.log("Response:", response.data);
      return null;
    }
  } catch (error) {
    console.log(`❌ ${name} - ERROR: ${error.message}`);
    return null;
  }
}

async function runTests() {
  console.log("🚀 Starting Finance Backend API Tests...\n");

  // Test 1: Server Health Check
  await testEndpoint("Server Health", {
    hostname: "localhost",
    port: 3000,
    path: "/",
    method: "GET",
  });

  // Test 2: Login (assuming admin user exists)
  const loginResponse = await testEndpoint(
    "Admin Login",
    {
      hostname: "localhost",
      port: 3000,
      path: "/api/auth/login",
      method: "POST",
      headers: { "Content-Type": "application/json" },
    },
    200,
    { email: "admin@example.com", password: "admin123" },
  );

  if (loginResponse && loginResponse.data.token) {
    adminToken = loginResponse.data.token;
    console.log("🔑 Admin token acquired");

    // Test 3: Get Users
    await testEndpoint("Get Users", {
      hostname: "localhost",
      port: 3000,
      path: "/api/users",
      method: "GET",
      headers: { Authorization: `Bearer ${adminToken}` },
    });

    // Test 4: Create Record
    const recordResponse = await testEndpoint(
      "Create Record",
      {
        hostname: "localhost",
        port: 3000,
        path: "/api/records",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
      },
      201,
      {
        amount: 1000,
        type: "income",
        category: "Test",
        date: "2024-01-01",
        note: "Test record",
      },
    );

    // Test 5: Get Records
    await testEndpoint("Get Records", {
      hostname: "localhost",
      port: 3000,
      path: "/api/records",
      method: "GET",
      headers: { Authorization: `Bearer ${adminToken}` },
    });

    // Test 6: Get Dashboard
    await testEndpoint("Get Dashboard", {
      hostname: "localhost",
      port: 3000,
      path: "/api/dashboard",
      method: "GET",
      headers: { Authorization: `Bearer ${adminToken}` },
    });

    // Test 7: Test Filtering
    await testEndpoint("Filter Records by Type", {
      hostname: "localhost",
      port: 3000,
      path: "/api/records?type=income",
      method: "GET",
      headers: { Authorization: `Bearer ${adminToken}` },
    });
  } else {
    console.log("❌ Cannot proceed with authenticated tests - login failed");
  }

  // Test 8: Unauthorized Access
  await testEndpoint(
    "Unauthorized Access",
    {
      hostname: "localhost",
      port: 3000,
      path: "/api/users",
      method: "GET",
    },
    401,
  );

  // Test 9: Invalid Endpoint
  await testEndpoint(
    "Invalid Endpoint",
    {
      hostname: "localhost",
      port: 3000,
      path: "/api/invalid",
      method: "GET",
    },
    404,
  );

  console.log("\n🎉 Testing completed!");
  console.log("\n📖 For detailed testing instructions, see TESTING.md");
  console.log("🔗 Full documentation available in README.md");
}

// Run tests
runTests().catch(console.error);
