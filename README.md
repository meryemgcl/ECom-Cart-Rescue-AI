# AI-Powered E-Commerce Drop-off Analyzer

This project is an AI-powered observability and log analysis dashboard specifically built for e-commerce platforms. It tracks user sessions and backend errors, and uses LLM (Large Language Model) integration to analyze drop-offs (e.g., when a user abandons their cart due to a technical error).

## Features

- **Checkout Simulation:** A mock e-commerce checkout page that generates realistic user sessions and deliberate backend failures.
- **Observability Dashboard:** A real-time admin panel that visualizes the drop-off events.
- **AI Analytics Engine:** Automatically correlates the frontend user session with backend errors and generates:
  - **Developer Report:** Technical stack trace, failing components, and architecture-level fix suggestions (like Circuit Breakers).
  - **Marketing Report:** Business impact, estimated revenue loss, and automated customer recovery actions (e.g., apology emails with discount codes).

## Tech Stack

- **Frontend:** React 18, React Router 6, TailwindCSS, Radix UI
- **Backend:** Express.js integrated with Vite dev server
- **AI Integration:** Simulated mock AI JSON responses for prototyping (ready to be hooked up to OpenAI/Groq).

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server (runs both client and server on port 8080):
   ```bash
   npm run dev
   ```

3. Open `http://localhost:8080` in your browser.
4. Try the **Checkout Simulation** to trigger an error, then visit the **Observability Dashboard** to view the AI analysis.

---
*Created as a prototype for advanced AI-driven system observability.*
