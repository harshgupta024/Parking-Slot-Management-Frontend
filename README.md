# PeterParking — Smart Parking Admin Dashboard 🚗

A streamlined, single-page admin dashboard for a smart parking facility. Designed as a high-performance, on-site allocator tool with zero authentication overhead.

## ✨ Key Features
- **Visual Grid**: Responsive grid showing all slots with real-time status.
- **Assignment System**: Randomly assigns vacant spots to arriving drivers based on Name and Car Number.
- **Status Indicators**: Clean "Vacant" (Green) and "Occupied" (Red) indicators on every card.
- **Fast Search**: Live search by Car Number.
- **Stats Bar**: Immediate feedback on Total, Vacant, and Occupied counts.

## 🛠️ Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS + Axios
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas

## 🚀 Setup Instructions

### 1. Configure the Environment
Ensure your MongoDB Atlas URI is set in `backend/.env`.
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/smartparking
PORT=5000
```
Then configure your API URL in `frontend/.env`.
```env
VITE_API_URL=http://localhost:5000
```

### 2. Install & Seed
Seed the database to drop previous collections and start fresh with 15 vacant slots across Floors A, B, and C.
```bash
cd backend
npm install
node seed.js
```

### 3. Run the Servers
Open three terminal windows:

**Terminal 1 — Backend API**:
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend UI**:
```bash
cd frontend
npm install
npm run dev
```

**Terminal 3 — Health Check**:
Visit [http://localhost:5173](http://localhost:5173).

## 🔌 API Reference (cURL Examples)

### Get all slots
```bash
curl http://localhost:5000/api/slots
```

### Assign a slot randomly
```bash
curl -X POST http://localhost:5000/api/assign-slot \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Smith", "carNumber": "XYZ-7890"}'
```

### Release a specific slot
```bash
curl -X POST http://localhost:5000/api/release-slot/B-02
```

---
*Built for SRM Full Stack Development — PeterParking System*
