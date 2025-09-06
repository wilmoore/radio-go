# Design Document

## Overview

The YouTube Music Radio Helper App is a cross-platform mobile application built using React Native to provide consistent behavior across iOS and Android. The app serves as a native wrapper around YouTube Music's web player, offering enhanced user experience through native navigation, recent seeds management, and Picture-in-Picture functionality while maintaining full compliance with YouTube's terms of service.

The architecture follows a modular approach with clear separation between native UI components, WebView integration, platform-specific services, and data persistence layers.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    A[React Native App] --> B[Navigation Layer]
    A --> C[State Management]
    A --> D[Platform Services]
    
    B --> E[Home Screen]
    B --> F[Player Screen]
    B --> G[Settings Screen]
    B --> H[Onboarding Flow]
    
    C --> I[Recent Seeds Store]
    C --> J[Settings Store]
    C --> K[App State Store]
    
    D --> L[WebView Manager]
    D --> M[PiP Service]
    D --> N[Storage Service]
    D --> O[URL Processor]
    
    L --> P[iOS WKWebView]
    L --> Q[Android WebView]
    
    M --> R[iOS PiP API]
    M --> S[Android MediaSession]
```

### Component Hierarchy

```mermaid
graph TD
    A[App Root] --> B[Navigation Container]
    B --> C[Tab Navigator]
    C --> D[Home Stack]
    C --> E[Settings Stack]
    
    D --> F[Home Screen]
    D --> G[Player Modal]
    
    F --> H[URL Input Component]
    F --> I[Recent Seeds List]
    
    G --> J[WebView Container]
    G --> K[Player Overlay]
    
    K --> L[Back Button]
    K --> M[PiP Button]
    K --> N[Track Info Display]
```

## Components and Interfaces

### Core Components

#### 1. WebView Manager
**Purpose:** Handles all WebView operations and YouTube Music integration

**Interface:**
```typescript
interface WebViewManager {
  loadURL(url: string): Promise<void>
  injectRadioScript(): Promise<void>
  extractTrackInfo(): Promise<TrackInfo>
  setupPiPHandlers(): void
  cleanup(): void
}

interface TrackInfo {
  title: string
  artist: string
  thumbnail: string
  originalUrl: string
}
```

**Responsibilities:**
- URL normalization and validation
- WebView lifecycle management
- JavaScript injection for radio auto-start
- Track metadata extraction
- PiP integration setup

#### 2. Recent Seeds Manager
**Purpose:** Manages persistent storage and retrieval of recent radio seeds

**Interface:**
```typescript
interface RecentSeedsManager {
  addSeed(track: TrackInfo): Promise<void>
  getRecentSeeds(): Promise<TrackInfo[]>
  clearSeeds(): Promise<void>
  getMaxSeeds(): number
}
```

**Responsibilities:**
- Persistent storage using AsyncStorage
- FIFO queue management (max 5 items)
- Data serialization/deserialization

#### 3. PiP Service
**Purpose:** Platform-specific Picture-in-Picture implementation

**Interface:**
```typescript
interface PiPService {
  isSupported(): boolean
  isPremiumUser(): Promise<boolean>
  enterPiP(): Promise<boolean>
  exitPiP(): Promise<void>
  setupMediaSession(trackInfo: TrackInfo): void
}
```

**Platform Implementations:**
- **iOS:** Uses AVPictureInPictureController with WKWebView
- **Android:** Uses PictureInPictureParams with MediaSession integration

#### 4. URL Processor
**Purpose:** Handles YouTube URL validation and normalization

**Interface:**
```typescript
interface URLProcessor {
  validateURL(url: string): boolean
  normalizeToMusicURL(url: string): string
  extractVideoId(url: string): string | null
}
```

**URL Patterns Supported:**
- `youtube.com/watch?v=VIDEO_ID`
- `youtu.be/VIDEO_ID`
- `music.youtube.com/watch?v=VIDEO_ID`

### Screen Components

#### 1. Home Screen
**Components:**
- Header with logo and settings icon
- URL input bar with paste functionality
- Recent seeds list with thumbnail, title, artist
- Loading states and error handling

#### 2. Player Screen (Modal)
**Components:**
- Fullscreen WebView container
- Native overlay with controls
- Back navigation button
- PiP button (conditional)
- Track information display

#### 3. Settings Screen
**Components:**
- Default mode toggle (Auto-start radio / Play track only)
- Clear recents button with confirmation
- About section with version info

#### 4. Onboarding Flow
**Components:**
- Splash screen with animated logo
- 3-slide carousel with swipe navigation
- Skip button and progress indicators

## Data Models

### Track Information Model
```typescript
interface TrackInfo {
  id: string              // Generated UUID
  title: string           // Song title
  artist: string          // Artist name
  thumbnail: string       // Album art URL
  originalUrl: string     // Original YouTube URL
  musicUrl: string        // Normalized music.youtube.com URL
  timestamp: number       // Unix timestamp when added
}
```

### App Settings Model
```typescript
interface AppSettings {
  defaultMode: 'auto-radio' | 'play-only'
  hasCompletedOnboarding: boolean
  showPiPGuide: boolean
  version: string
}
```

### App State Model
```typescript
interface AppState {
  currentTrack: TrackInfo | null
  isPlaying: boolean
  isPiPActive: boolean
  recentSeeds: TrackInfo[]
  settings: AppSettings
}
```

## Error Handling

### Error Categories

#### 1. Network Errors
- **Offline Detection:** Check connectivity before WebView operations
- **Timeout Handling:** 30-second timeout for WebView loading
- **Retry Logic:** Exponential backoff for failed requests

#### 2. WebView Errors
- **Load Failures:** Display user-friendly error with retry option
- **JavaScript Injection Failures:** Fallback to manual radio start
- **Navigation Errors:** Graceful handling of blocked navigation

#### 3. Platform-Specific Errors
- **PiP Unavailable:** Hide PiP controls gracefully
- **Storage Errors:** Fallback to in-memory storage
- **Permission Errors:** Request permissions with clear explanations

### Error Recovery Strategies

```typescript
interface ErrorHandler {
  handleWebViewError(error: WebViewError): void
  handleNetworkError(error: NetworkError): void
  handleStorageError(error: StorageError): void
  showUserFriendlyError(message: string): void
}
```

## Testing Strategy

### Unit Testing
**Framework:** Jest with React Native Testing Library

**Coverage Areas:**
- URL processing and validation logic
- Recent seeds management operations
- Settings persistence and retrieval
- Error handling utilities
- Platform detection logic

**Test Files:**
- `URLProcessor.test.ts`
- `RecentSeedsManager.test.ts`
- `PiPService.test.ts`
- `WebViewManager.test.ts`

### Integration Testing
**Framework:** Detox for E2E testing

**Test Scenarios:**
- Complete user flow: URL input → Radio launch → PiP activation
- Recent seeds: Add seed → Navigate away → Return → Launch from recents
- Settings: Change default mode → Verify behavior change
- Error handling: Invalid URL → Error display → Recovery

### Platform Testing
**iOS Testing:**
- WKWebView integration with YouTube Music
- PiP functionality with AVPictureInPictureController
- App Store compliance verification

**Android Testing:**
- WebView/Chrome Custom Tabs integration
- MediaSession and notification controls
- PiP with different Android versions (API 26+)

### Performance Testing
**Metrics to Monitor:**
- WebView memory usage during extended playback
- App startup time with/without cached data
- Battery usage during background PiP playback
- Network usage for metadata extraction

**Tools:**
- React Native Performance Monitor
- Flipper for debugging
- Platform-specific profiling tools

### Accessibility Testing
**Requirements:**
- Screen reader compatibility for all UI elements
- Keyboard navigation support
- High contrast mode support
- Font scaling support

**Testing Tools:**
- iOS: Accessibility Inspector
- Android: Accessibility Scanner
- Manual testing with screen readers

## Platform-Specific Implementation Details

### iOS Implementation
**WebView:** WKWebView with custom configuration
- JavaScript injection for radio auto-start
- Cookie sharing with Safari for authentication
- Custom user agent for optimal YouTube Music experience

**PiP Integration:**
- AVPictureInPictureController setup
- Delegate methods for PiP state changes
- Background audio session configuration

### Android Implementation
**WebView:** Chrome Custom Tabs or WebView based on availability
- JavaScript interface for native communication
- Custom tabs for better performance and security
- WebView fallback for older devices

**PiP Integration:**
- PictureInPictureParams configuration
- MediaSession for playback controls
- Foreground service for background audio (Premium only)

**Notification Controls:**
- MediaStyle notification with play/pause/skip
- Integration with system media controls
- Proper cleanup on app termination