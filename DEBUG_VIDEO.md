# Video Playback Debugging Guide

## Issue: Videos not playing when clicked

### Common Causes & Solutions:

#### 1. **Network Permissions**
- **Android**: Check `android/app/src/main/AndroidManifest.xml` has:
  ```xml
  <uses-permission android:name="android.permission.INTERNET" />
  <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
  ```

#### 2. **iOS Network Security**
- **iOS**: Check `ios/ReelApp/Info.plist` has:
  ```xml
  <key>NSAppTransportSecurity</key>
  <dict>
    <key>NSAllowsArbitraryLoads</key>
    <true/>
  </dict>
  ```

#### 3. **Video URLs Changed**
- Changed from `https://` to `http://` for better compatibility
- Using Google's test video URLs that are known to work

#### 4. **react-native-video Version**
- Using version `^6.0.0-rc.0` which may have issues
- Try downgrading: `npm install react-native-video@5.2.1`

#### 5. **Native Linking Issues**
- For Android, run: `npx react-native run-android --reset-cache`
- For iOS, run: `cd ios && pod install && cd ..`

### Debug Steps:

#### Step 1: Check Console Logs
Open your debugger and look for these messages:
- "Video load started for: [URL]"
- "Video loaded successfully: [data]"
- "Video error: [error details]"

#### Step 2: Test with Simple URLs
Replace video URLs in `src/constants/data.ts` with:
```javascript
videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
```

#### Step 3: Test Video Component Separately
Create a simple test screen with just the video component.

#### Step 4: Check Device/Emulator
- Test on physical device vs emulator
- Check device's internet connection
- Try different video formats (mp4, m3u8, etc.)

### Current Implementation Features:
- ✅ Error handling with fallback
- ✅ Loading states
- ✅ Console logging for debugging
- ✅ Alert messages for video errors
- ✅ Poster images as fallback
- ✅ Proper video cleanup

### Quick Fixes to Try:

1. **Restart Metro**:
   ```bash
   npx react-native start --reset-cache
   ```

2. **Rebuild App**:
   ```bash
   npx react-native run-android
   ```

3. **Check Network**: Make sure your device/emulator has internet access

4. **Try Different Video URLs**: Replace with simpler test videos

5. **Check react-native-video Installation**:
   ```bash
   npm uninstall react-native-video
   npm install react-native-video@5.2.1
   npx react-native run-android
   ```

### Working Component: ReelCardWorking.tsx
The new `ReelCardWorking` component includes:
- Better error handling
- Loading indicators
- Console logging
- Fallback for failed videos
- User-friendly error messages

This should resolve the video playback issues!