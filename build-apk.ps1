$ErrorActionPreference = "Stop"

Write-Host "=== 1. Building the Web Application ===" -ForegroundColor Cyan
npm run build

Write-Host "=== 2. Syncing Web Assets with Capacitor ===" -ForegroundColor Cyan
npx cap sync android

Write-Host "=== 3. Configuring environment variables for Gradle ===" -ForegroundColor Cyan
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME = "C:\Users\Pragnya Sri\AppData\Local\Android\Sdk"

Write-Host "Using JAVA_HOME: $env:JAVA_HOME"
Write-Host "Using ANDROID_HOME: $env:ANDROID_HOME"

Write-Host "=== 4. Compiling the Android APK ===" -ForegroundColor Cyan
Push-Location android
try {
    .\gradlew.bat assembleDebug
} finally {
    Pop-Location
}

Write-Host "=== 5. Copying the built APK to root directory ===" -ForegroundColor Cyan
$apkSource = "android\app\build\outputs\apk\debug\app-debug.apk"
$apkDest = "GalliQueen-debug.apk"

if (Test-Path $apkSource) {
    Copy-Item $apkSource $apkDest -Force
    Write-Host "SUCCESS: APK successfully built and copied to $apkDest" -ForegroundColor Green
    Get-Item $apkDest
} else {
    Write-Error "Error: Built APK file not found at $apkSource"
}
