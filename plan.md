# Implementation Plan: Android VPN Shell

This plan outlines the steps to create a single-file Android VPN shell as requested. Since the current environment is set up for a React/Vite web application, this plan focuses on placing the Android source files in the specified paths, although the environment cannot compile or run Android/Kotlin code.

## Scope Summary
- Create the `MainActivity.kt` file containing both the activity and the VPN service.
- Document the required Android Manifest changes (since there is no existing `AndroidManifest.xml`).
- Note: This environment is not configured for Android development, so these files will serve as a code repository/transfer rather than a functional build.

## Affected Areas
- `app/src/main/java/com/kbliss/eazitech/vpn/MainActivity.kt` (New file)
- `AndroidManifest.xml` (Conceptual/Reference provided in plan)

## Assumptions & Open Questions
- **Assumption:** The user will handle the actual Gradle build system and Manifest integration in an external Android Studio environment.
- **Assumption:** `YOUR_SERVER_IP` needs to be replaced with a placeholder or left for the user. I will leave it as `YOUR_SERVER_IP` as per the prompt instructions.

## Phases

### Phase 1: Directory Setup & File Creation
- Create the directory structure: `app/src/main/java/com/kbliss/eazitech/vpn/`.
- Create `MainActivity.kt` with the provided Kotlin code.
- **Owner:** `frontend_engineer` (acting as general code generator)

### Phase 2: Manifest & Configuration Reference
- Create a `README_ANDROID.md` or similar file to store the XML manifest snippets and build instructions so the user knows how to use the single-file shell.
- **Owner:** `frontend_engineer`

## File Details

### MainActivity.kt
Path: `app/src/main/java/com/kbliss/eazitech/vpn/MainActivity.kt`
Content: (As provided in the user request)

### Manifest Snippet
To be documented for the user:
```xml
<uses-permission android:name="android.permission.INTERNET"/>
<service
    android:name=".KBlissVpnService"
    android:permission="android.permission.BIND_VPN_SERVICE"
    android:exported="false">
    <intent-filter>
        <action android:name="android.net.VpnService"/>
    </intent-filter>
</service>
```
