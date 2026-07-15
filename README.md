# Frontend Bundle Builder

A React implementation of a multi-step security bundle builder based on the provided Figma design.

## Features

- Multi-step accordion bundle builder
- Dynamic product rendering from JSON
- Product variant selection with independent quantities
- Live review panel
- Real-time pricing calculation
- LocalStorage persistence ("Save my system for later")
- Responsive layout

## Tech Stack

- React
- Vite
- Context API
- useReducer
- Tailwind CSS

## Installation

```bash
npm install
npm run dev
```

## Project Structure

- Product data is loaded from a local JSON file.
- State is managed using Context API and useReducer.
- Bundle configuration is persisted using LocalStorage.

## Notes

- Checkout is implemented as a placeholder.
- Product images and variants are rendered dynamically from JSON.