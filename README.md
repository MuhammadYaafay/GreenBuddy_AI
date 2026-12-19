# GreenBuddy Mobile App

A cross-platform plant care app built with React Native and Expo. Users add their plants, scan leaves with the camera for a health diagnosis, get care schedules and alerts, and chat with an AI assistant for plant advice.

This is the mobile front end. It talks to the GreenBuddy backend over a REST API.

## Features

- Onboarding, registration and login
- Home dashboard with garden overview and urgent alerts
- Add and manage plants, with details, analytics and scan history
- Camera or gallery plant scan with a diagnosis and treatment steps from the backend
- Care schedule and recommendations
- Alerts with unread count
- AI assistant chat for plant questions

## Tech stack

React Native, Expo (Expo Router), TypeScript, Zustand for state, React Navigation, Lucide icons.

## Screenshots

_Screenshots and a short demo video will be added here._

## Run it locally

Prerequisites: Node.js 18+ and the Expo Go app on your phone (or an emulator).

```bash
git clone https://github.com/MuhammadYaafay/GreenBuddy_AI.git
cd GreenBuddy_AI
npm install
cp .env.example .env     # set EXPO_PUBLIC_API_BASE_URL
npm run dev
```

Then scan the QR code with Expo Go.

## Configuration

| Variable | Purpose |
|---|---|
| `EXPO_PUBLIC_API_BASE_URL` | Base URL of the GreenBuddy backend API |

## Scripts

- `npm run dev` starts the Expo dev server
- `npm run typecheck` runs TypeScript checks
- `npm run lint` lints the code
- `npm run build:web` exports the web build

## Project structure

```
app/            Expo Router entry
src/app/        Navigation (tabs and root stack)
src/features/   alerts, assistant, auth, care, home, plants, profile, scan
src/shared/     API client, UI components, theme
src/stores/     Zustand stores
```

## Team

Team project built with Adil Javed. This repository holds the mobile app.
