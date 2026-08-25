# Foodie – Recipe Management App

A React Native (Expo) recipe app built for the Coursera final project.

## Structure
```
foodie-recipe-app/
├── App.js        # entire app (feed, categories, favorites, my recipes, add/edit form)
├── app.json       # Expo config
├── package.json   # dependencies (expo, expo-image-picker only – no navigation libs)
└── README.md
```

## Why this structure
Previous attempts failed on Snack because of `@react-navigation` package
resolution timeouts. This version uses a tiny custom stack-based navigator
built with plain React `useState`, so there are **no external navigation
dependencies** — only `expo-image-picker` (an official Expo module) is used,
for the "Add New Recipe" image upload.

## Running
- **Snack**: snack.expo.dev → "Import Git Repository" → paste this repo's URL.
- **Locally**: `npm install` then `npx expo start`.
