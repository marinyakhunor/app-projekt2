# EverydayAI - Capacitor Mobile App

Complete mobile app template. Build for iOS, Android, and Windows from one codebase.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Test in Browser (Optional)
```bash
npm start
```
Opens at http://localhost:3000

### 3. Build for Mobile
```bash
npm run build
```

### 4. Initialize Capacitor (First Time Only)
```bash
npx cap init EverydayAI com.yourname.everydayai --web-dir build
```

### 5. Add Mobile Platforms
```bash
# iOS (Mac + Xcode required)
npm install @capacitor/ios
npx cap add ios

# Android
npm install @capacitor/android
npx cap add android
```

### 6. Sync Code to Native Projects
```bash
npm run deploy:mobile
```

### 7. Open Native IDE
```bash
# iOS - opens Xcode
npx cap open ios

# Android - opens Android Studio
npx cap open android
```

### 8. Build & Run
- **iOS**: In Xcode, select your device/simulator and click ▶️ Run
- **Android**: In Android Studio, click ▶️ Run

---

## Publishing

### iOS (Apple App Store)
1. Need Apple Developer Account ($99/year)
2. In Xcode: Product → Archive → Distribute App
3. Upload via Transporter or Xcode

### Android (Google Play Store)
1. Need Google Play Console ($25 one-time)
2. In Android Studio: Build → Generate Signed Bundle/APK
3. Upload .aab file to Play Console

### Windows (Microsoft Store)
1. Need Partner Center account ($19 one-time)
2. Package as MSIX and upload

---

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm start` | Run in browser |
| `npm run build` | Build production bundle |
| `npm run deploy:mobile` | Build + sync to native |
| `npx cap sync` | Sync web code to native |
| `npx cap open ios` | Open Xcode |
| `npx cap open android` | Open Android Studio |
| `npx cap run ios` | Build and run on iOS device |
| `npx cap run android` | Build and run on Android device |

---

## Free Alternative: Expo Cloud Builds

If you don't have a Mac or don't want to install Android Studio:

```bash
# Install Expo CLI
npm install -g @expo/cli

# Create Expo project (separate from this)
# Then use EAS Build cloud service:
eas build --platform ios    # 15 free builds/month
eas build --platform android # 15 free builds/month
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `cap` command not found | Run `npx cap` instead |
| iOS build fails | Update Xcode to latest version |
| Android build fails | Update Android Studio + SDK |
| White screen on device | Check that `https://js.puter.com/v2/` loads |
| App too slow | Enable Hermes in `ios/Podfile` or `android/app/build.gradle` |

---

## Need Help?

- Capacitor Docs: https://capacitorjs.com/docs
- React Docs: https://react.dev
- Puter.js Docs: https://puter.com
