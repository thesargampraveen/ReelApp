# React Native Reels App - Installation Guide

## Overview
A complete React Native Reels UI application similar to Instagram Reels, built with React Native CLI. Features full-screen video playback, vertical scrolling, auto-play functionality, and smooth animations.

## Prerequisites
- Node.js (>= 18)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development on macOS)
- CocoaPods (for iOS dependencies)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
# or
yarn install
```

### 2. Install iOS Dependencies (iOS only)
```bash
cd ios && pod install && cd ..
```

### 3. Link Vector Icons (Android)
For Android, you need to link react-native-vector-icons:
```bash
npx react-native link react-native-vector-icons
```

Or manually add to `android/app/build.gradle`:
```gradle
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
```

### 4. Platform-Specific Setup

#### Android Setup
- Permissions are already configured in `AndroidManifest.xml`:
  - `INTERNET`
  - `ACCESS_NETWORK_STATE`
  - `WAKE_LOCK`

#### iOS Setup
- Info.plist is configured to allow arbitrary loads for video streaming
- No additional setup required

### 5. Metro Configuration
The `metro.config.js` is configured to handle video assets (mp4, mov, avi, mkv).

## Running the App

### Android
```bash
npm run android
# or
npx react-native run-android
```

### iOS
```bash
npm run ios
# or
npx react-native run-ios
```

## Features Implemented

### Core Features
- ✅ Home screen with horizontal scrollable reel thumbnails
- ✅ Full-screen reel player with vertical scrolling (FlatList with pagingEnabled)
- ✅ Auto-play focused video, pause others (only 1 playing at a time)
- ✅ Tap to play/pause functionality
- ✅ Static like button with animation
- ✅ Username and description display
- ✅ Navigation between home and reel screens

### Technical Features
- ✅ React Native CLI (not Expo)
- ✅ react-native-video for video handling
- ✅ FlatList for smooth vertical scrolling
- ✅ @react-navigation/native and @react-navigation/native-stack for routing
- ✅ 3 dummy videos from Google Cloud Storage
- ✅ Android/iOS specific configurations
- ✅ Proper linking and native dependencies setup

### UI/UX Features
- ✅ Full-screen immersive reel experience
- ✅ Clean, reusable components
- ✅ Instagram Reels-inspired design
- ✅ Safe areas handled properly
- ✅ Smooth animations and transitions

## File Structure

```
src/
├── components/
│   ├── home/
│   └── reels/
│       └── ReelCard.tsx
├── screens/
│   ├── HomeScreen.tsx
│   └── ReelPlayerScreen.tsx
├── navigation/
│   └── AppNavigator.tsx
├── utils/
│   └── videoUtils.ts
├── styles/
│   └── globalStyles.ts
└── constants/
    └── data.ts
```

## Troubleshooting

### Common Issues

1. **Video not playing**
   - Ensure internet connection is available
   - Check if the video URLs are accessible
   - Verify react-native-video is properly linked

2. **Navigation issues**
   - Make sure react-native-screens is properly installed
   - Run `pod install` for iOS after installing navigation dependencies

3. **Build errors**
   - Clean the project: `npx react-native start --reset-cache`
   - For Android: `cd android && ./gradlew clean && cd ..`
   - For iOS: Clean build folder in Xcode

4. **Metro bundler issues**
   - Reset Metro cache: `npx react-native start --reset-cache`
   - Check metro.config.js configuration

### Performance Tips

1. **Optimize video playback**
   - Videos auto-pause when not in view
   - Only one video plays at a time
   - Use appropriate video resolutions

2. **Smooth scrolling**
   - FlatList is configured with `pagingEnabled`
   - `getItemLayout` for better performance
   - `initialScrollIndex` for direct navigation

## Dependencies

### Production Dependencies
- react-native-video: Video playback
- @react-navigation/native: Navigation framework
- @react-navigation/native-stack: Stack navigation
- react-native-screens: Native screen optimization
- react-native-safe-area-context: Safe area handling
- react-native-vector-icons: Icon components
- react-native-reanimated: Smooth animations

### Development Dependencies
- Standard React Native CLI setup
- TypeScript configuration
- ESLint and Prettier for code formatting

## Video Sources
The app uses sample videos from Google Cloud Storage for demonstration purposes. Replace these URLs in `src/constants/data.ts` with your own video content.

## Next Steps / Enhancements

1. Add video loading states and progress indicators
2. Implement video buffering handling
3. Add comment functionality
4. Implement user profiles
5. Add video upload capability
6. Integrate with backend API
7. Add push notifications
8. Implement video caching for better performance

## Support
For issues and questions, refer to the React Native documentation or create an issue in the project repository.