# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

YouTube Music Radio Helper App - a React prototype for launching YouTube Music radio stations from any YouTube URL. Complete specifications are in `.kiro/specs/youtube-music-radio-helper/`.

## Development Commands

All development commands should be run from the `.kiro/prototype/` directory:

```bash
cd .kiro/prototype/

# Install dependencies
npm i

# Start development server (runs on port 3000)
npm run dev

# Build for production
npm run build
```

## Architecture

React/Vite prototype with state-based screen navigation in App.tsx. Target platform is React Native (see `.kiro/specs/` for full architecture).

## Component Structure

- `src/components/` - Screen components with navigation callback props
- `src/components/ui/` - Radix UI components with Tailwind styling
- YouTube red theme (`#FF0000`) for active states

## Key Constraints

- YouTube ToS compliance required (no ad blocking, API circumvention)
- PiP only for Premium users
- Recent seeds max 5 items (FIFO)