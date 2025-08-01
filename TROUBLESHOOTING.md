# Android Build Troubleshooting

## Issue: "Failed to install the app. Command failed with exit code 1"

This is a common issue on Windows when building React Native apps. Here are several solutions:

### Solution 1: Use PowerShell or Command Prompt
Instead of using bash/Git Bash, try running the commands in PowerShell or Command Prompt:

```powershell
# Open PowerShell as Administrator
cd C:\Users\Admin\ReelApp
npx react-native run-android
```

### Solution 2: Clean and Rebuild
```powershell
# Clean everything
cd android
.\gradlew clean
cd ..
npx react-native start --reset-cache

# In a new terminal
npx react-native run-android
```

### Solution 3: Manual Gradle Build
```powershell
cd android
.\gradlew assembleDebug
.\gradlew installDebug
```

### Solution 4: Check Android Setup
1. Ensure Android SDK is properly installed
2. Set ANDROID_HOME environment variable
3. Add platform-tools to PATH
4. Check if emulator/device is connected: `adb devices`

### Solution 5: Alternative Approach - Build APK Manually
```powershell
cd android
.\gradlew assembleDebug
# APK will be in android/app/build/outputs/apk/debug/
```

### Solution 6: If Still Failing
The issue might be with react-native-video dependency. Try:

```powershell
npm uninstall react-native-video
npm install react-native-video@5.2.1
npx react-native run-android
```

### Environment Variables to Check
- ANDROID_HOME: Should point to Android SDK
- JAVA_HOME: Should point to JDK
- PATH: Should include platform-tools and tools

### Quick Verification Commands
```powershell
adb devices          # Should show connected device/emulator
java -version        # Should show Java version
echo $ANDROID_HOME   # Should show SDK path
```

## Working Alternative - Start Without Video

If you want to test the app without video functionality first, you can comment out the Video component in `ReelCard.tsx` and replace it with a placeholder image, then add video functionality back once the basic app is running.