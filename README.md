# GreenBuddy Mobile UI

GreenBuddy is a modern, cross-platform mobile application designed to help users care for their plants with ease. Built using React Native and Expo, it offers a beautiful, intuitive interface and a suite of smart features for plant management, health monitoring, and AI-powered assistance.

## Features

### 🌱 Home Dashboard
- Personalized greeting with user name
- Quick actions: Scan, Ask AI, View Schedule, Add Plant
- Garden overview: total plants, healthy plants, plants needing care
- Urgent alerts banner
- Preview of your plants with quick access

### 🔔 Alerts
- View and manage plant health alerts
- Urgent and high-priority notifications

### 🧠 AI Assistant
- Chat with an AI assistant for plant care advice
- Get instant answers to plant-related questions

### 🔐 Authentication
- Onboarding, login, and registration screens
- Secure user management

### 🪴 Plant Management
- Add, view, and manage your plants
- Plant details, analytics, and scan history
- Health status and care recommendations

### 📅 Care Schedule
- View and manage plant care schedules
- Personalized recommendations

### 📷 Plant Scanning
- Scan plants using your device camera
- Get explainable AI-powered diagnoses
- View scan history and results

### 👤 Profile
- Edit user profile and preferences
- Profile settings

## Tech Stack
- **React Native** (Expo)
- **TypeScript**
- **Zustand** for state management
- **React Navigation** for routing
- **Supabase** for backend integration
- **Lucide** icons

## Project Structure

```
app.json
index.js
package.json
tsconfig.json
src/
  app/           # Navigation and root stacks
  features/      # Feature modules (alerts, assistant, auth, care, home, plants, profile, scan)
  shared/        # Shared UI components, theme, and utilities
  stores/        # Zustand stores for state management
assets/images/   # App icons and images
```

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   # or
   pnpm install
   ```
2. **Start the development server:**
   ```sh
   npm run dev
   ```
3. **Run on your device:**
   - Use Expo Go app or an emulator

## Scripts
- `npm run dev` — Start Expo development server
- `npm run build` — Build the app for web
- `npm run lint` — Lint the codebase
- `npm run typecheck` — TypeScript type checking

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
[MIT](LICENSE)

## Backend Setup
This project includes a fully functional FastAPI backend utilizing MongoDB as its data store.

### Prerequisites
- Python 3.9+
- MongoDB instance running locally (e.g. `mongodb://localhost:27017`) or via a cloud provider.

### Running the Backend
1. **Navigate to the backend directory:**
   ```sh
   cd backend
   ```
2. **Install dependencies:**
   ```sh
   pip install -r requirements.txt
   ```
3. **Configure Environment Variables:**
   Copy `.env.example` to `.env` and fill in any required variables.
   ```sh
   cp .env.example .env
   ```
4. **Start the FastAPI Server:**
   ```sh
   uvicorn app.main:app --reload
   ```
   The backend will be running at `http://localhost:8000`. You can test out the API endpoints interactively at `http://localhost:8000/docs` (Swagger UI).

### Connecting Expo App to Backend
Ensure that your mobile application uses `http://localhost:8000` (or `http://YOUR_LOCAL_IP:8000` if testing on a physical device) as its base API URL for all its network requests. Since Expo apps can run on an external device or simulator, if `localhost` fails, use the local IPv4 address of the host machine running the FastAPI server.
