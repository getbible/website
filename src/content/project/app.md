# getBible — the native Bible reader

Read and search a Bible offline, study a word in its original language or follow a commentary without losing your place. The reader uses native Flutter controls.

[Download builds](https://github.com/getbible/app/releases) · [Repository](https://github.com/getbible/app) · [Support](https://git.vdm.dev/getBible/support) · [All projects](/project/)

The getBible app brings the [web reader](/project/app-getbible-life/) experience to phones, tablets and desktops. Choose a package for your device from GitHub Releases. The [installation guide](https://github.com/getbible/app/blob/HEAD/docs/INSTALLING.md) explains the pre-release labels, signing requirements and checksums. Linux users can also install the `getbible` preview from [VDM Packages](https://get.vastdevelopmentmethod.com/assets/install.html?owner=getBible). The separate [getBible.Life desktop shell](/project/desktop/) opens the web reader in a dedicated window.

If you still use a build from before Alpha 5, export your private work first. Alpha 5 changed package and database names and requires a [clean installation](https://github.com/getbible/app/blob/HEAD/docs/INSTALLING.md#alpha-5-requires-a-clean-installation). Earlier data does not migrate automatically.

## Read and study a passage

1. Select the Bible name to view its licence and source. Search by name, language or abbreviation and choose **Open in reader**. Switching Bibles keeps the same passage where the new edition has it.
2. Tap the passage to choose a book and chapter. The [Bible v3](/api/bible/v3/) data supplies the books, introductions, headings and verse text available in each edition.
3. Tap a word for a [dictionary](/api/dictionaries/v1/) definition, or select a phrase to search for it. Where the edition supplies them, Strong’s numbers, lemmas and transliterations help connect words to the original language.
4. Open a [commentary](/api/commentaries/v1/) from a verse or chapter. Tap a citation for a [reference preview](/api/query/v3/). Close it to return to the commentary or choose **Open in reader** to move to the verse.

Use [Search v3](/api/search/v3/) online to find a phrase across a translation or narrow it to a testament or selected books. **Installed** searches a fully downloaded Bible locally. Choose **Online** explicitly for filters available only from the service.

## Bookmarks, notes and notebooks

A verse can belong to several personal or [shared topics](/api/bookmarks/v1/). Open a topic to read the verses in your selected Bible. **Copy to my markings** makes a private copy of a public topic that you can edit independently.

Inline notes and whole-verse markings follow the verse across translations. Markings on selected words stay with the original translation. Use **Notebooks** for longer reflections or sermon drafts with attributed Scripture quotations.

Under **Backup and restore**, choose **Complete private backup** to keep notebooks, drafts, notes, markings, preferences and reading position. **Website-compatible backup** exports a file for the web app and omits notebooks. Store these readable JSON files privately. Download public resources again on a new device.

## Prepare for offline reading

Open **Downloads & storage** to watch the selected Bible and the dictionary and commentary collections download in the background. Keep the app active until the resources you need are ready. Turn off **Keep offline** to remove an individual resource and exclude it from automatic downloads. The complete public bookmark collection is a separate download.

Once 30 days have passed since a successful check, the app checks for revisions the next time you open it or use the resource. **Check for updates** runs the check immediately. A changed resource replaces the installed copy only after verification and indexing succeed. See [how getBible stays in sync with CrossWire](/crosswire/).

## Supported targets

| Target | Development/test command | Distribution output |
|---|---|---|
| Android | `flutter run -d android` | Development APK, optional signed APK or AAB |
| iOS/iPadOS | `flutter run -d ios` | Simulator ZIP, unsigned device bundle or signed IPA |
| Web | `flutter run -d chrome` | Static website with an offline application shell |
| Windows | `flutter run -d windows` | Setup EXE and portable ZIP |
| macOS | `flutter run -d macos` | DMG and app ZIP |
| Linux | `flutter run -d linux` | DEB, RPM, Arch package and portable archive |

## Requirements

- Use the Flutter SDK pinned in [`.flutter-version`](https://github.com/getbible/app/blob/HEAD/.flutter-version) and Dart 3.12.2 or newer.
- Install Android Studio and the Android SDK for Android builds.
- Use macOS with Xcode for iOS and macOS builds.
- Install the corresponding platform toolchain for Windows or Linux. See [local development](https://github.com/getbible/app/blob/HEAD/docs/LOCAL_DEVELOPMENT.md).

## Start developing

```bash
git clone https://github.com/getbible/app.git
cd app
flutter doctor -v
flutter pub get
flutter run
```

The application ID and iOS bundle ID are `life.getbible.mobile`. No API key is required for the public GetBible API.

## Test the application

The fastest interactive test is the web target:

```bash
flutter pub get
flutter run -d chrome
```

For Android, enable USB debugging or start an emulator, then run `flutter devices` and select the device with `flutter run`. For a pull request, open its successful **Flutter CI** run and choose the versioned package for your platform under **Artifacts**. Use the iOS simulator bundle for testing on a Mac or a signed build for a physical iPhone or iPad. Serve a compiled web build over HTTP.

## Quality checks

```bash
dart format --output=none --set-exit-if-changed .
flutter analyze
flutter test
flutter build apk --debug
```

CI also tests native Linux reading, study and offline use, verifies startup and persistence in a browser, and builds packages on each target platform. See [testing](https://github.com/getbible/app/blob/HEAD/docs/TESTING.md) for device checks.

## Release builds

Android:

```bash
flutter build apk --release
flutter build appbundle --release
```

iOS, on macOS:

```bash
flutter build ios --release --no-codesign
```

Signing keys and provisioning profiles must never be committed. Complete instructions are in [deployment and distribution](https://github.com/getbible/app/blob/HEAD/docs/DEPLOYMENT.md).

## Architecture

Flutter renders the reader directly. Each API has a typed adapter, and the local repositories use Drift and SQLite. The reader can show saved Scripture when the network is unavailable and indicates whether it could verify the copy.

```text
lib/
  application/          reader lifecycle and study controllers
  core/                 errors, validation, identity and localisation
  data/api/             shared transport and typed API clients
  data/database/        local SQLite schema and platform executors
  data/repositories/    cache and persistence implementations
  domain/models/        versioned data contracts
  domain/repositories/  persistence contracts
  presentation/         native reader, search and study controls
  services/             Scripture mapping, backup and Markdown
```

See [architecture](https://github.com/getbible/app/blob/HEAD/docs/ARCHITECTURE.md) and [data contracts](https://github.com/getbible/app/blob/HEAD/docs/DATA_AND_BACKUPS.md).

## Privacy

Notes, notebooks, markings, preferences and reading position stay on your device. No account is required. Online search sends the phrase and filters you choose. Reference and study requests send the selected passage or public resource identifiers. See the [privacy policy draft](https://github.com/getbible/app/blob/HEAD/docs/PRIVACY.md).

## Branding

All platform launchers, favicons, splash artwork, window icons, and in-app identity use the approved GetBible artwork in `assets/branding/`. CI validates a committed checksum manifest so generated Flutter template icons cannot silently return. The source artwork must be replaced only with explicitly approved GetBible assets.

## Documentation index

- [Agent operating guide](https://github.com/getbible/app/blob/HEAD/AGENTS.md)
- [Architecture](https://github.com/getbible/app/blob/HEAD/docs/ARCHITECTURE.md)
- [API and cache workflow](https://github.com/getbible/app/blob/HEAD/docs/API_AND_CACHE.md)
- [Data and backup compatibility](https://github.com/getbible/app/blob/HEAD/docs/DATA_AND_BACKUPS.md)
- [Dictionaries](https://github.com/getbible/app/blob/HEAD/docs/dictionaries.md)
- [Commentaries](https://github.com/getbible/app/blob/HEAD/docs/commentaries.md)
- [Public topics and private copies](https://github.com/getbible/app/blob/HEAD/docs/public-topics.md)
- [Notebooks](https://github.com/getbible/app/blob/HEAD/docs/notebooks.md)
- [Feature-parity ledger](https://github.com/getbible/app/blob/HEAD/docs/FEATURE_PARITY.md)
- [Web-to-Flutter parity contract](https://github.com/getbible/app/blob/HEAD/docs/WEB_FLUTTER_PARITY.md)
- [Source-backed parity audit (July 2026)](https://github.com/getbible/app/blob/HEAD/docs/PARITY_AUDIT_2026-07.md)
- [Brand assets](https://github.com/getbible/app/blob/HEAD/docs/BRANDING.md)
- [Testing and QA](https://github.com/getbible/app/blob/HEAD/docs/TESTING.md)
- [Deployment and distribution](https://github.com/getbible/app/blob/HEAD/docs/DEPLOYMENT.md)
- [Release checklist](https://github.com/getbible/app/blob/HEAD/docs/RELEASE_CHECKLIST.md)
- [Privacy policy draft](https://github.com/getbible/app/blob/HEAD/docs/PRIVACY.md)

## License

The [application licence](https://github.com/getbible/app/blob/HEAD/LICENSE) covers the source code. Check the selected translation’s details and the notices for each study resource before reusing the content.

## Feature-parity ledger

The [feature ledger](https://github.com/getbible/app/blob/HEAD/docs/FEATURE_PARITY.md) tracks how the Flutter reader compares with the web reader. It records implemented features, remaining differences and checks that require a physical device. When reporting a difference, include the build, platform, translation and passage.

## GetBible API and cache workflow

The reader uses `https://api.getbible.net/v3` as its Bible API root.

| Resource | Endpoint | Reader behaviour |
|---|---|---|
| Translations | `/translations.json` | Discover editions and translation hashes |
| Books | `/{translation}/books.json` | Discover source book IDs, names and hashes |
| Chapters | `/{translation}/{book}/chapters.json` | Locate individual chapter files and their hashes |
| Book | `/{translation}/{book}.json` | Read introductions and nested records where supplied |
| Chapter | `/{translation}/{book}/{chapter}.json` | Store the verified source bytes |
| Full translation | `/{translation}.json` | Install the selected Bible for offline reading |

For a chapter download the reader checks the corresponding `.sha` file before and after retrieval, then compares the digest of the original response bytes. A change during download or a failed verification leaves the previous valid copy available. The reader preserves verse text and the source information used for dictionary links and formatting. It discovers book and verse numbers from each edition, including books outside the usual 66.

## Support and source documentation

For questions about this project, installation, unexpected output, or contributing, use the [single GetBible support desk](https://git.vdm.dev/getBible/support). Include the project, installed release or commit, operating system, relevant API version, and a minimal reproduction. General enquiries can be sent to [getBible@TrueChristian.church](mailto:getBible@TrueChristian.church).

This guide follows the [repository README](https://github.com/getbible/app/blob/HEAD/README.md) and [FEATURE PARITY](https://github.com/getbible/app/blob/HEAD/docs/FEATURE_PARITY.md), [API AND CACHE](https://github.com/getbible/app/blob/HEAD/docs/API_AND_CACHE.md). Scripture and study resources retain their own source licences; a software licence does not relicense the texts.
