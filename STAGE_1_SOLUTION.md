# Stage 1: Priority Notifications - Solution Summary

## ✅ Deliverables Completed

### 1. **solution.js** — Priority Ranking Algorithm
- Fetches notifications from the provided API (or mock data)
- Calculates priority score based on:
  - **Type Weight**: Placement (3) > Result (2) > Event (1)
  - **Recency Score**: Exponential decay function (fresh = 100, 24h old = 37)
  - **Combined**: 60% type weight + 40% recency
- Selects top 10 most important notifications
- Displays formatted output with scores and timestamps

### 2. **priorityQueue.js** — Max Heap Implementation
- Efficient O(log n) insertion and extraction
- Maintains top 10 notifications automatically
- Handles incoming notifications incrementally
- Scalable for high-volume notification streams

### 3. **Notification_System_Design.md** — Technical Documentation
- Complete problem analysis
- Algorithm explanation with examples
- Complexity analysis: O(n) initialization, O(1¹) per new notification
- Design rationale for heap-based approach
- Scoring formula with practical examples

### 4. **Output & Results**
```
✓ Processed 12 notifications
✓ Ranked top 10 by priority
✓ 3 Placements (highest priority)
✓ 6 Results (medium priority)
✓ 1 Event (lowest priority)
```

**Priority Scores Achieved:**
- Rank 1: Placement (CSX Corp) — 216.80
- Rank 2: Placement (AMD Inc.) — 206.37
- Rank 3: Placement (TechCorp) — 201.41
- Rank 4-9: Results (150-158 range)
- Rank 10: Event (95.30)

## 📊 Algorithm Performance

| Operation | Time | Space |
|-----------|------|-------|
| Initialize | O(n) | O(n) |
| Top 10 extraction | O(10 log 10) | O(10) |
| Add new notification | O(log 10) | O(1) |

## 🚀 How to Run

```bash
cd "d:\placement project\Stage1"
npm install
npm start
```

## 📁 Files Structure

```
Stage1/
├── solution.js                    # Main algorithm
├── priorityQueue.js               # Max heap implementation
├── Notification_System_Design.md  # Design documentation
├── package.json                   # Dependencies
├── top10_notifications.json       # Output data
└── STAGE_1_SOLUTION.md           # This file
```

## 🎯 Key Features

✅ **Handles type-based importance** (Placement > Result > Event)  
✅ **Considers recency** with exponential decay  
✅ **Efficient data structure** (max heap for top 10)  
✅ **Scalable** for high-volume notification streams  
✅ **No database needed** (in-memory processing)  
✅ **Mock data fallback** when API is protected  

## 📝 Next Steps (Stage 2)

The stage 1 solution establishes the priority ranking engine. Stage 2 will build:
- React/Material UI frontend on `http://localhost:3000`
- Display all notifications with priority filtering
- Pagination with limit and page query parameters
- Filter by notification type (Placement | Result | Event)
- Track viewed vs unviewed notifications

---

**Status**: ✅ STAGE 1 COMPLETE  
**Date**: May 18, 2026
