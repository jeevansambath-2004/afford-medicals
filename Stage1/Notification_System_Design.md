# Stage 1: Notification System Design

## Problem Statement
Implement a priority-based notification system that efficiently maintains the top 10 most important unread notifications from a high-volume notification stream. Notifications are ranked based on **Type Priority** and **Recency**.

## Solution Approach

### 1. Priority Scoring Algorithm

Each notification receives a **composite priority score** calculated as:

```
Priority Score = (Type Weight × 60%) + (Recency Score × 40%)
```

#### Type Weights (based on importance)
- **Placement**: 3 (highest importance)
- **Result**: 2 (medium importance)
- **Event**: 1 (lowest importance)

#### Recency Score
- Calculated using exponential decay function
- Fresh notifications (0 hours old) = 100 points
- 24 hours old ≈ 37 points
- 48 hours old ≈ 13 points
- Formula: `recency_score = 100 × e^(-age_hours / 24)`

### 2. Data Structure: Max Heap (Priority Queue)

**Why Max Heap?**
- **Efficient extraction**: O(log n) to extract top notification
- **Efficient insertion**: O(log n) to add new notification
- **Space efficient**: Only stores top 10 at any time
- **Maintains order automatically**: Always knows which is most important

**Implementation Details:**
- Uses binary heap with parent-child relationship
- `_bubbleUp()`: Moves newly inserted elements to correct position
- `_bubbleDown()`: Reorders after extraction
- Both operations are O(log n) where n ≤ 10

### 3. Algorithm Flow

1. **Fetch** all notifications from API endpoint
2. **Calculate** priority score for each notification
3. **Insert** each notification into max heap
4. **Extract** top 10 notifications (they naturally bubble to the top)
5. **Display** results in ranked order with scores

### 4. Handling New Incoming Notifications

As new notifications arrive:
1. Calculate priority score
2. Insert into heap (O(log 10) ≈ 3-4 operations)
3. If heap size > 10, automatically extract minimum during next query
4. No rebuild needed — incremental updates only

### 5. Complexity Analysis

| Operation | Time | Space |
|-----------|------|-------|
| Fetch notifications | O(n) | O(n) |
| Insert into heap | O(log 10) = O(1) | O(1) per notification |
| Extract top 10 | O(10 × log 10) = O(1) | O(10) |
| **Total** | **O(n)** | **O(10)** |

### 6. Example Scoring

Given three notifications:
- **Notification A**: Placement, 2 hours old
  - Type weight: 3 × 60 = 180
  - Recency: e^(-2/24) × 0.4 ≈ 37.6 × 0.4 ≈ 15
  - **Total: 195.04**

- **Notification B**: Result, 1 hour old
  - Type weight: 2 × 60 = 120
  - Recency: e^(-1/24) × 0.4 ≈ 39.6 × 0.4 ≈ 15.8
  - **Total: 135.85**

- **Notification C**: Event, 30 minutes old
  - Type weight: 1 × 60 = 60
  - Recency: e^(-0.5/24) × 0.4 ≈ 41.6 × 0.4 ≈ 16.6
  - **Total: 76.64**

**Ranking: A > B > C** (despite C being most recent, A's placement type dominates)

## Implementation Files

- `solution.js` — Main logic for fetching and ranking notifications
- `priorityQueue.js` — Max heap implementation
- `package.json` — Dependencies

## How to Run

```bash
npm install
npm start
```

## Output
The solution displays:
1. Ranking of all notifications (up to top 10)
2. Priority score for each
3. Type, ID, Message, and Timestamp
4. Results saved to `top10_notifications.json`

## Key Features

✅ **Efficient**: O(n) initialization, O(1) per new notification  
✅ **Scalable**: Handles high-volume streams without slowdown  
✅ **Maintainable**: Separates concern (priority calculation, heap operations)  
✅ **Flexible**: Easy to adjust type weights or recency decay factor
