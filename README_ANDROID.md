# K.BlissEaziTecH VPN - Android Configuration

This project contains a single-file VPN shell for Android.

## Setup Instructions

1. **Place the file**: Ensure `MainActivity.kt` is located at `app/src/main/java/com/kbliss/eazitech/vpn/MainActivity.kt`.
2. **Update Server IP**: Open `MainActivity.kt` and replace `YOUR_SERVER_IP` with your actual proxy server address.
3. **Update Manifest**: Add the following to your `AndroidManifest.xml`:

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET"/>
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE"/>
    
    <application>
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <service
            android:name=".KBlissVpnService"
            android:permission="android.permission.BIND_VPN_SERVICE"
            android:exported="false">
            <intent-filter>
                <action android:name="android.net.VpnService"/>
            </intent-filter>
        </service>
    </application>
</manifest>
```

4. **Dependencies**: Ensure your `build.gradle` includes `androidx.appcompat:appcompat`.