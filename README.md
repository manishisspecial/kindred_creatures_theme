# Kindred Creatures - Full Website Color System

A comprehensive color system showcase built with React and Tailwind CSS.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Color System

The color system includes:

1. **Brand Core** - Primary brand colors
2. **Extended Neutrals** - Neutral color palette
3. **Functional Colors** - Success, warning, error, and info colors
4. **Buttons** - Button styles and states
5. **Text Styles** - Typography color system
6. **Backgrounds & Layouts** - Background color specifications

All colors are configured in `tailwind.config.js` and can be used throughout your application using Tailwind's utility classes.

## Usage

You can use the colors in your components like this:

```jsx
// Brand colors
<div className="bg-primary-teal text-white">...</div>
<div className="bg-accent-magenta">...</div>

// Functional colors
<div className="bg-success-green">...</div>
<div className="bg-error-red">...</div>

// Text colors
<p className="text-link-text">Link</p>
<p className="text-muted-text">Muted text</p>
```

