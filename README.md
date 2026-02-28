# Nutrition Snap (MVP)

An AI-powered nutrition logger. Snap a photo of your meal, and get instant calories, macros, and TCM insights.

## Features
- 📸 **Camera/Gallery Access:** Snap a pic of your food.
- 🧠 **AI Analysis:** Uses GPT-4-Vision to identify dishes and portions.
- 🌿 **TCM Tips:** Custom health advice based on Traditional Chinese Medicine principles.

## Setup

1.  **Clone the repo:**
    ```bash
    git clone https://github.com/dreamerfra87/nutrition-snap.git
    cd nutrition-snap
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure API Key:**
    - Open `services/nutritionService.js`.
    - Replace `'YOUR_OPENAI_API_KEY'` with your actual key.

4.  **Run the app:**
    ```bash
    npx expo start
    ```

5.  **Test on Device:**
    - Download **Expo Go** on your phone.
    - Scan the QR code from the terminal.
