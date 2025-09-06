# Requirements Document

## Introduction

The YouTube Music Radio Helper App is a mobile application that provides users with a seamless way to launch and play YouTube Music Radio stations directly within the app using an embedded WebView. The app eliminates the friction of browser switching while maintaining compliance with YouTube's terms of service. Key features include in-app playback, recent seeds management, Picture-in-Picture (PiP) support for Premium users, and a clean native UI for radio discovery and control.

## Requirements

### Requirement 1

**User Story:** As a music listener, I want to paste a YouTube URL and automatically start its radio station within the app, so that I can discover similar music without leaving the app environment.

#### Acceptance Criteria

1. WHEN a user pastes a valid YouTube URL into the input bar THEN the system SHALL normalize the URL to music.youtube.com format
2. WHEN the normalized URL is processed THEN the system SHALL launch a WebView container with the YouTube Music player
3. WHEN the WebView loads THEN the system SHALL automatically trigger "Start Radio" functionality
4. IF the URL is invalid or unsupported THEN the system SHALL display an error message and remain on the home screen
5. WHEN radio playback begins THEN the system SHALL save the seed track to recent seeds list

### Requirement 2

**User Story:** As a returning user, I want to quickly access my recently used radio seeds, so that I can restart favorite radio stations without re-entering URLs.

#### Acceptance Criteria

1. WHEN a user opens the app THEN the system SHALL display up to 5 recent seeds on the home screen
2. WHEN a user taps a recent seed THEN the system SHALL immediately launch the WebView player with that seed's radio station
3. WHEN a new seed is added THEN the system SHALL maintain the list in chronological order with newest first
4. WHEN the recent seeds list exceeds 5 items THEN the system SHALL remove the oldest entry
5. WHEN a user clears recents in settings THEN the system SHALL remove all stored recent seeds

### Requirement 3

**User Story:** As a mobile user, I want Picture-in-Picture support for radio playback, so that I can multitask while continuing to listen to music.

#### Acceptance Criteria

1. WHEN a user has YouTube Premium AND the device supports PiP THEN the system SHALL display a PiP button overlay on the WebView
2. WHEN a user taps the PiP button THEN the system SHALL minimize the video into a PiP window
3. WHEN PiP is active THEN the system SHALL allow the user to switch apps while maintaining audio playback
4. IF the user does not have Premium THEN the system SHALL NOT display PiP controls
5. WHEN PiP is not supported by the device THEN the system SHALL hide PiP functionality

### Requirement 4

**User Story:** As a first-time user, I want clear onboarding that explains the app's purpose and functionality, so that I understand how to use the radio helper effectively.

#### Acceptance Criteria

1. WHEN a user opens the app for the first time THEN the system SHALL display a splash screen with logo and tagline
2. WHEN the splash screen completes THEN the system SHALL show an onboarding carousel with 3 slides
3. WHEN a user completes onboarding THEN the system SHALL navigate to the home screen
4. WHEN a user taps skip THEN the system SHALL immediately navigate to the home screen
5. WHEN onboarding is completed once THEN the system SHALL not show it again on subsequent launches

### Requirement 5

**User Story:** As a user, I want intuitive navigation between app sections, so that I can easily access home, recents, and settings.

#### Acceptance Criteria

1. WHEN the app loads THEN the system SHALL display a bottom tab bar with Home, Recents, and Settings tabs
2. WHEN a user taps any tab THEN the system SHALL navigate to the corresponding screen with visual feedback
3. WHEN the player is active THEN the system SHALL open it modally over the current screen
4. WHEN a user taps the back button in the player THEN the system SHALL return to the previous screen
5. WHEN navigating between tabs THEN the system SHALL maintain the state of each screen

### Requirement 6

**User Story:** As a user, I want to customize app behavior through settings, so that I can control default playback modes and manage my data.

#### Acceptance Criteria

1. WHEN a user accesses settings THEN the system SHALL display options for default mode (Auto-start radio vs Play track only)
2. WHEN a user changes the default mode THEN the system SHALL save the preference and apply it to future launches
3. WHEN a user selects "Clear recents" THEN the system SHALL remove all stored recent seeds after confirmation
4. WHEN a user accesses About section THEN the system SHALL display app version, terms, and attribution information
5. WHEN settings are modified THEN the system SHALL persist changes across app sessions

### Requirement 7

**User Story:** As a user, I want responsive and polished UI interactions, so that the app feels native and professional.

#### Acceptance Criteria

1. WHEN a user taps any button THEN the system SHALL provide visual feedback (ripple/fade effect)
2. WHEN transitioning from Home to Player THEN the system SHALL use a slide-up animation
3. WHEN loading recent seeds THEN the system SHALL use slide-in list animations
4. WHEN displaying the PiP guide modal THEN the system SHALL use spring easing animation
5. WHEN any loading occurs THEN the system SHALL provide appropriate loading indicators

### Requirement 8

**User Story:** As a user, I want the app to work consistently across iOS and Android platforms, so that I have a reliable experience regardless of my device.

#### Acceptance Criteria

1. WHEN running on iOS THEN the system SHALL use WKWebView for YouTube Music embedding
2. WHEN running on Android THEN the system SHALL use Chrome Custom Tabs or native WebView
3. WHEN PiP is activated on Android THEN the system SHALL integrate with system MediaSession
4. WHEN background play is needed on Android THEN the system SHALL show persistent notification with playback controls (Premium only)
5. WHEN the app launches on either platform THEN the system SHALL maintain consistent UI and functionality

### Requirement 9

**User Story:** As a user, I want the app to respect YouTube's terms of service, so that I can use the service without concerns about compliance.

#### Acceptance Criteria

1. WHEN playback occurs THEN the system SHALL use YouTube's official player without modification
2. WHEN ads are served THEN the system SHALL display them normally without interference
3. WHEN background play is requested THEN the system SHALL only enable it for Premium users through official means
4. WHEN any YouTube content is accessed THEN the system SHALL NOT attempt downloads, ad removal, or API circumvention
5. WHEN the WebView loads THEN the system SHALL maintain all YouTube functionality and user authentication