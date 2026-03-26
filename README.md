# Modular Weather App (Test Task)

A high-performance, modular React Native (Expo) application built with **TypeScript**, **Zustand**, and **Zod**. This project demonstrates clean architecture patterns, specifically designed for easy service replacement and adaptive UI.

## 🚀 Key Features & Task Compliance

| Requirement | Implementation Details | Status |
| :--- | :--- | :---: |
| **Input Location** | Text input with debounced logic and state-driven updates. | ✅ |
| **Toggle Services** | Seamlessly switch between Open-Meteo API and a Mock Service. | ✅ |
| **Auto-Refresh** | Changing services automatically re-fetches data for the current location. | ✅ |
| **Unit Testing** | 100% logic coverage for validation and service mapping via Jest. | ✅ |
| **Modularity** | Interface-driven design (`IWeatherService`) for decoupled services. | ✅ |
| **Adaptive UI** | Dynamic theme switching (Colors/Styles) based on service & weather-code. | ✅ |
| **Input Validation** | Strict Zod schema supporting Unicode (English, Cyrillic, etc.). | ✅ |
| **TypeScript** | Fully typed codebase for safety and better development experience. | ✅ |

## 🏗️ Architecture & Modularity

The app is built on the **Dependency Inversion** principle. The UI depends on an abstraction (`IWeatherService`), not a concrete implementation.

### "What if a service stops working?"
Replacing a service is as simple as:
1.  Implementing a new class that follows the `IWeatherService` interface.
2.  Registering the new instance in `src/services/WeatherServiceRegistry.ts`.
3.  **Result:** The UI, State Store, and Validation logic remain untouched.

### "Adaptive UI"
The app uses a dynamic styling engine (`src/theme/theme.ts`). 
- **Service-Based:** The Mock service forces a "Purple Theme" to clearly distinguish it during testing.
- **Data-Based:** The Open-Meteo service adapts to the `isDay` boolean, switching between Light and Night modes.

## 📂 Project Structure

```text
src/
 ├── components/     # Reusable UI components (Input, Display, Toggle)
 ├── core/           # Core interfaces and shared types
 ├── services/       # Concrete logic for different weather providers
 ├── store/          # Zustand state management (Weather logic & persistence)
 ├── theme/          # Dynamic design system and color schemes
 └── utils/          # Business logic helpers (Validation, formatting)
```

## 🛠️ Getting Started

### Installation
1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Run Locally
```bash
# Start Expo development server
npm start
```
-   Press **`w`** for Web.
-   Press **`i`** for iOS Simulator.
-   Press **`a`** for Android Emulator.

### Running Tests
```bash
# Execute Jest unit tests
npm test
```

## 🧪 Testing Coverage
-   **Validation:** Ensures English/Ukrainian city names work, while invalid characters are blocked.
-   **Services:** Verifies that raw API data is correctly mapped to our internal `WeatherData` format.
-   **Mocking:** Simulates network delays and errors to test UI resilience.
