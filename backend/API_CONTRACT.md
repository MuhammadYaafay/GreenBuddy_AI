# API Contract Summary

This document outlines the JSON response contracts that the backend must strictly adhere to.

## Models (TypeScript Interfaces mapped to JSON)

### User
```json
{
  "name": "string",
  "email": "string",
  "preferences": {
    "notifications": true,
    "darkMode": true,
    "theme": "dark"
  }
}
```

### Plant
```json
{
  "id": "string",
  "name": "string",
  "type": "Succulent" | "Fern" | "Flowering" | "Vegetable" | "Herb" | "Tree",
  "location": "Indoor" | "Outdoor",
  "healthScore": 0,
  "image": "string",
  "lastWatered": "string",
  "nextWaterDate": "string",
  "sunlight": "string",
  "wateringFrequency": "string",
  "fertilizeFrequency": "string",
  "notes": "string",
  "addedDate": "string"
}
```

### CareTask
```json
{
  "id": "string",
  "plantId": "string",
  "plantName": "string",
  "type": "water" | "fertilize" | "prune" | "repot" | "mist",
  "description": "string",
  "date": "string",
  "isCompleted": false,
  "priority": "high" | "medium" | "low"
}
```

### Alert
```json
{
  "id": "string",
  "type": "water" | "fertilize" | "pest" | "health",
  "title": "string",
  "description": "string",
  "plantName": "string",
  "plantId": "string",
  "priority": "urgent" | "high" | "medium" | "low",
  "timestamp": "string",
  "isRead": false
}
```

### ScanResult
```json
{
  "id": "string",
  "plantId": "string",
  "plantName": "string",
  "timestamp": "string",
  "image": "string",
  "diagnosis": "string",
  "confidence": 0,
  "severity": "healthy" | "mild" | "moderate" | "severe",
  "affectedAreas": "string",
  "treatmentSteps": ["string"],
  "treatmentDuration": "string"
}
```

### ChatMessage
```json
{
  "id": "string",
  "sender": "user" | "assistant",
  "message": "string",
  "timestamp": "string"
}
```

## API Endpoints Summary

| Method | Endpoint | Request Body | Response Shape | Notes / Frontend File |
|---|---|---|---|---|
| POST | `/api/auth/login` | `{ "email": "str", "password": "str" }` | `{ "user": User, "token": "str" }` | `LoginScreen.tsx` |
| POST | `/api/auth/register` | `{ "name": "str", "email": "str", "password": "str" }` | `{ "user": User, "token": "str" }` | `RegisterScreen.tsx` |
| GET | `/api/plants` | None | `Plant[]` (list of Plant) | `MyPlantsScreen.tsx` / store |
| GET | `/api/plants/{id}` | None | `Plant` | `PlantDetailsScreen.tsx` |
| POST | `/api/plants` | `Omit<Plant, "id">` | `Plant` | `AddPlantScreen.tsx` |
| PUT | `/api/plants/{id}` | `Partial<Plant>` | `Plant` | updatePlant in store |
| DELETE | `/api/plants/{id}` | None | `{ "detail": "deleted" }` | deletePlant in store |
| GET | `/api/care` | None | `CareTask[]` | `CareScheduleScreen.tsx` |
| PUT | `/api/care/{id}/complete` | `{ "isCompleted": bool }` | `CareTask` | toggleTaskCompletion in store |
| GET | `/api/alerts` | None | `Alert[]` | `AlertsScreen.tsx` |
| PUT | `/api/alerts/{id}/read` | None | `Alert` | markAsRead in store |
| PUT | `/api/alerts/read-all` | None | `{ "detail": "all read" }` | markAllAsRead in store |
| DELETE | `/api/alerts/{id}` | None | `{ "detail": "dismissed" }` | dismissAlert in store |
| GET | `/api/scans` | `?plantId=str` (optional) | `ScanResult[]` | `PlantScanHistoryScreen.tsx` |
| POST | `/api/scans` | `{ "image": "str", "plantId": "str" }` | `ScanResult` | `ProcessingScanScreen.tsx` |
| GET | `/api/chat` | None | `ChatMessage[]` | `ChatAssistantScreen.tsx` |
| POST | `/api/chat` | `{ "message": "str" }` | `ChatMessage` (assistant response) | `ChatAssistantScreen.tsx` |
| DELETE | `/api/chat` | None | `{ "detail": "cleared" }` | clearMessages in store |
