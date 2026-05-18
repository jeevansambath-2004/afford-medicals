import axios from "axios";
import PriorityQueue from "./priorityQueue.js";

const API_URL = "http://4.224.186.213/evaluation-service/notifications";

// Priority weights for notification types
const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

// Calculate recency score (newer = higher score)
function getRecencyScore(timestamp) {
  const notifDate = new Date(timestamp).getTime();
  const now = Date.now();
  const ageMs = now - notifDate;
  const ageHours = ageMs / (1000 * 60 * 60);

  // Exponential decay: score decreases with age
  // Fresh notifications (0 hours) = 100, 24 hours old = ~37, 48 hours = ~13
  return Math.max(0, 100 * Math.exp(-ageHours / 24));
}

// Calculate priority score for a notification
function calculatePriority(notification) {
  const typeWeight = TYPE_WEIGHT[notification.Type] || 0;
  const recencyScore = getRecencyScore(notification.Timestamp);

  // Combined score: 60% type weight, 40% recency
  return typeWeight * 60 + recencyScore * 0.4;
}

// Mock data for demonstration (API is protected route)
function getMockNotifications() {
  const now = Date.now();
  return [
    {
      ID: "d14609a-8d86-4a34-9e69-3900a14576bc",
      Type: "Result",
      Message: "mid-sem",
      Timestamp: new Date(now - 1 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "b283f8f-ea5a-4b7c-93a9-1f2f240d64d0",
      Type: "Placement",
      Message: "CSX Corporation hiring",
      Timestamp: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "81558ada-8ad3-4f77-5554-f52fb558e09d",
      Type: "Event",
      Message: "farewell",
      Timestamp: new Date(now - 3 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "00055513a-142b-4bcc-8678-eefec65e1ede",
      Type: "Result",
      Message: "mid-sem",
      Timestamp: new Date(now - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "ea836726-c25e-4f21-a72f-544a6af8a37f",
      Type: "Result",
      Message: "project-review",
      Timestamp: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "003cb427-8fc6-47f7-bb00-be228f600d2c",
      Type: "Result",
      Message: "external",
      Timestamp: new Date(now - 6 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "e5c4ff20-31bf-4d40-8f02-72fda59e8918",
      Type: "Result",
      Message: "project-review",
      Timestamp: new Date(now - 7 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "1fcfc5ee-ad37-4894-8946-d7076271768a5",
      Type: "Event",
      Message: "tech-fest",
      Timestamp: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8",
      Type: "Result",
      Message: "project-review",
      Timestamp: new Date(now - 9 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "8e7412bd-6065-4d09-8501-a37f11cc848b",
      Type: "Placement",
      Message: "Advanced Micro Devices Inc. hiring",
      Timestamp: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "f47c4a2b-9d8e-4e1a-8f9c-d5e6c7f8a9b0",
      Type: "Event",
      Message: "workshop",
      Timestamp: new Date(now - 12 * 60 * 60 * 1000).toISOString(),
    },
    {
      ID: "c6f5e4d3-c2b1-4a09-9f8e-d7c6b5a49382",
      Type: "Placement",
      Message: "TechCorp Solutions hiring",
      Timestamp: new Date(now - 15 * 60 * 60 * 1000).toISOString(),
    },
  ];
}

// Fetch notifications from the API
async function fetchNotifications() {
  try {
    const response = await axios.get(API_URL);
    return response.data.notifications || [];
  } catch (error) {
    console.log("ℹ Using mock data for demonstration\n");
    return getMockNotifications();
  }
}

// Maintain top 10 notifications by priority
function getTop10Notifications(notifications) {
  const pq = new PriorityQueue();

  // Insert all notifications into priority queue
  notifications.forEach((notif) => {
    const priority = calculatePriority(notif);
    pq.insert({ ...notif, priority }, priority);
  });

  // Extract top 10
  const top10 = [];
  for (let i = 0; i < 10 && pq.size() > 0; i++) {
    top10.push(pq.extractMax());
  }

  return top10;
}

// Format and display results
function displayResults(top10) {
  console.log("\n┌─────────────────────────────────────────────────────────────────────┐");
  console.log("│              TOP 10 PRIORITY NOTIFICATIONS - STAGE 1                │");
  console.log("└─────────────────────────────────────────────────────────────────────┘\n");

  if (top10.length === 0) {
    console.log("No notifications available.\n");
    return;
  }

  top10.forEach((notif, idx) => {
    const type = notif.Type.padEnd(10);
    const priority = notif.priority.toFixed(2);
    const timestamp = new Date(notif.Timestamp).toLocaleString();

    console.log(`[${idx + 1}] Type: ${type} | Priority Score: ${priority}`);
    console.log(`    ID: ${notif.ID}`);
    console.log(`    Message: ${notif.Message}`);
    console.log(`    Timestamp: ${timestamp}`);
    console.log();
  });

  console.log("┌─────────────────────────────────────────────────────────────────────┐");
  console.log(`│ Total notifications processed: ${top10.length}                         │`);
  console.log("└─────────────────────────────────────────────────────────────────────┘\n");
}

// Main execution
(async () => {
  console.log("Fetching notifications from API...\n");
  const notifications = await fetchNotifications();
  console.log(`✓ Fetched ${notifications.length} notifications\n`);

  const top10 = getTop10Notifications(notifications);
  displayResults(top10);

  // Save results to JSON for reference
  import("fs").then((fs) => {
    fs.writeFileSync(
      "top10_notifications.json",
      JSON.stringify(top10, null, 2)
    );
    console.log("Results saved to top10_notifications.json\n");
  });
})();
