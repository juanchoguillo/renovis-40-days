# Renovis Protocol - 40 Days to Renewal

A comprehensive personal transformation tracker built with React, Vite, and Tailwind CSS.

## Features

- **Daily Tracker**: Track 14 daily habits across Spirit, Mind, Body, and Heart
- **Smart Content System**: Cycling content for Bible readings, Pituitary studies, and son activities
- **Dashboard Analytics**: Visual progress tracking across all 40 days
- **Persistent Storage**: All progress saved in localStorage
- **Responsive Design**: Works on mobile, tablet, and desktop

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## Project Structure

```
renovis-protocol/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Additional styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles with Tailwind
├── public/
│   └── vite.svg         # Favicon
├── index.html           # HTML entry point
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
└── eslint.config.js     # ESLint configuration
```

## Daily Habits Tracked

### Self, Spirit & Mind (7 items)
- OMAD Fasting
- 30 Min Workout
- Pituitary Study (cycling content)
- Bible Reading (40-day plan)
- 30 Min Meditation
- Book Reading
- Finance Study

### Professional Career (2 items)
- Renoviz Goal (with custom task input)
- Build Online Profile (with custom task input)

### Family & Heart (5 items)
- Connection with Wife
- Accordion Practice
- Son Activity 1 (Active/Body - cycling content)
- Son Activity 2 (Analytic/Mind - cycling content)
- Son Activity 3 (Creative/Soul - cycling content)

## Technologies Used

- **React 18.3** - UI framework
- **Vite 5.4** - Build tool
- **Tailwind CSS 3.4** - Styling
- **Lucide React 0.263** - Icons
- **localStorage** - Data persistence

## Key Features

### Content Generation System
- 7 Pituitary reading themes (cycling)
- 40 unique Bible passages
- 7 Active son activities (cycling)
- 7 Analytic son activities (cycling)
- 7 Creative son activities (cycling)

### Dashboard Analytics
- Overall completion percentage
- Category breakdowns (Spirit, Mind, Body, Heart)
- 40-day visual grid with completion status
- Click any day to jump to it in the tracker

### Data Persistence
All progress is automatically saved to localStorage with schema version tracking (V6).

## License

Personal use project.