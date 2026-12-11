# E2 Store - Android app

This app has no screens of its own: it is a thin wrapper that loads
`https://major309robin.github.io/E2-Store/` (see `app/src/main/res/values/strings.xml`,
`home_url`) full-screen. Update the website and the app updates with it immediately -
there is nothing in the app to rebuild for a content change.

It exists instead of a browser bookmark for two reasons a browser tab cannot do:

1. It lets the page talk to a receiver on your local network over plain `http`
   (the Files / Terminal / Dashboard / Live TV tabs) even though the site itself is
   `https`. A normal mobile browser blocks that as "mixed content"; this app allows it
   (see `network_security_config.xml`).
2. It wires up the native Android file picker (the Files tab's "Upload" button) and
   file downloads, which a bare WebView does not support on its own.

I could not compile this into a finished `.apk` here - I don't have the Android SDK or
internet access in this environment - so you get the source project and two ways to
turn it into an actual app file, both free:

## Option A - build it automatically on GitHub (recommended, no install needed)

1. Unzip this project and add the whole `android/` folder to the root of your
   `Major309Robin/E2-Store` repo (so you end up with `E2-Store/android/app/...`).
2. Add the included `build-apk.yml` (shipped next to this project, not inside it) as
   `.github/workflows/build-apk.yml` in that same repo.
3. Push. Go to the repo's **Actions** tab and watch "Build E2 Store APK" run - it takes
   a couple of minutes. When it finishes, the APK is attached to the repo's existing
   **app_download** release (the same one `E2.Store.apk` already comes from), so the
   website's existing download link picks it up automatically.
4. You can also trigger a rebuild any time from **Actions → Build E2 Store APK → Run
   workflow**, with nothing to change.

## Option B - build it yourself in Android Studio

1. Install [Android Studio](https://developer.android.com/studio) (free).
2. **Open** this `android/` folder as a project (not "Import" - just **Open**).
3. Let it sync (first run downloads the Gradle wrapper and Android SDK pieces it
   needs - this requires internet once).
4. **Build → Build Bundle(s) / APK(s) → Build APK(s)**. The finished file appears
   under `app/build/outputs/apk/debug/app-debug.apk`.
5. To change what the app points at (e.g. your own fork of the site), it's the one
   line `home_url` in `app/src/main/res/values/strings.xml`.

## Signing

Both options above produce the app signed with the Android debug key, which installs
fine on any device (with "install from unknown sources" allowed, since it is not
coming from the Play Store) but is not suitable for publishing to the Play Store.
If you want this on the Play Store, you'll need your own release keystore - ask and
I can wire that up too (it needs a password only you should hold, so I can set up the
Gradle config but can't generate the actual signing key for you).
