# getBible.Life — browser Bible reader

Read and study Scripture at [app.getbible.life](https://app.getbible.life/). Save a Bible for offline reading, write a note, or share a chapter as Markdown with its translation notice.

[Repository](https://github.com/getbible/app.getbible.life) · [Support](https://git.vdm.dev/getBible/support) · [All projects](/project/)

The React and TypeScript reader uses [Bible v3](/api/bible/v3/) and the public search, reference and study APIs. It also provides the reference for the [native Flutter reader](/project/app/) and runs in the [desktop shell](/project/desktop/).

## Features

On your first visit, the reader opens the daily Scripture in the King James Version. Select **getBible.Life** to return to that reading at any time.

- Follow a passage link such as [Ephesians 5](https://app.getbible.life/KJV/Ephesians/5), move between chapters with a swipe or `Alt` + arrow keys, and return to your last visible verse on your next visit.
- Choose a reading font, text size, width, light or dark palette and paragraph or verse layout. Translation details include the source, version history and licence. The interface follows the translation language and supports right-to-left reading.
- Turn on the headings and paragraph breaks supplied by an edition. Where available, source annotations mark supplied words, quotations, explanatory notes and references.
- Select the glasses button to copy or download a chapter as Markdown. The file includes the translation name and copyright or licence notice.

### Search and study

Search for all words, any word or an exact phrase. Narrow the results by book, testament, case, accents, exclusions or word proximity. Choose Bible order, reverse order or relevance. Results arrive in pages. Select a hit to open the verse and see the matching words highlighted.

Select a word to open dictionaries that contain a matching definition. Follow related entries and Strong’s identifiers where supplied. Open a commentary at a verse or chapter and select a linked citation to preview the passage without leaving your place.

### Notes and markings

Select a verse number to mark the whole verse or highlight just a word or phrase. Whole-verse markings and notes follow the reference when you switch translations. A phrase retains its original wording and edition. Export notes, markings and colours as JSON. Import a backup to merge saved work without duplicating existing entries.

## API architecture

| Resource | Endpoint example or pattern |
| --- | --- |
| [Bible v3](/api/bible/v3/) | `https://api.getbible.net/v3/translations.json` |
| Translation books and chapters | `/v3/{translation}/books.json` and `/v3/{translation}/{book}/chapters.json` |
| Chapter and hash | `/v3/{translation}/{book}/{chapter}.json` and its `.sha` companion |
| Full translation and hash | `/v3/{translation}.json` and its `.sha` companion |
| [Search v3](/api/search/v3/) | `https://search.getbible.net/v3/kjv?q=grace&limit=25&offset=0` |
| [Query v3](/api/query/v3/) | `https://query.getbible.net/v3/kjv/John%203%3A16` |
| [Dictionaries v1](/api/dictionaries/v1/) | `https://dictionaries.getbible.net/v1/dictionaries.json` |
| [Commentaries v1](/api/commentaries/v1/) | `https://commentaries.getbible.net/v1/commentaries.json` |
| [Bookmarks v1](/api/bookmarks/v1/) | `https://bookmarks.getbible.net/v1/topics.json` |

The reader keeps the published verse text intact. Its word links and display styles use the separate annotations in v3 so saved text selections stay attached to the original words.

## Requirements

- Node.js 22.13 or newer
- npm 10 or newer

## Development

```bash
git clone https://github.com/getbible/app.getbible.life.git
cd app.getbible.life
npm ci
npm run dev
```

Open the address printed by the development server.

## Quality checks

```bash
npm run lint
npm test
```

`npm test` runs the TypeScript unit tests, builds the production Worker, validates the artifact contract, and verifies the rendered HTML.

## Deploy your own reader

Deployment is for maintainers of a reader installation. Configure and authenticate your own Cloudflare account and review the repository's deployment settings before running this command from your checkout:

```bash
npm run deploy
```

The deployment script runs all tests, requires Wrangler authentication, and deploys the verified Worker and static assets to Cloudflare. This command belongs to the reader repository; it does not deploy the GetBible documentation website.

## Cache behavior

Open **Reader options → Downloads & storage** to save the current Bible, individual dictionaries and commentaries, or whole study collections. After the first successful online installation, the browser can also reopen the reader itself offline. Previously opened reference previews can be reused. Live search needs a connection.

The reader checks individual chapters against their published hashes and verifies complete downloads before replacing saved copies. When you read online after 30 days, the reader refreshes saved resources in the background. A failed refresh leaves the previous copy available. See [how getBible keeps Scripture in sync with CrossWire](/crosswire/).

The browser stores downloaded material separately from notes, markings and preferences. Export a backup before clearing browser storage or choosing **Clear all local data**. These actions can erase private work as well as downloaded texts.

## Bookmark topics

Open **Study** to browse translated shared topics alongside personal bookmarks. Download one topic or the whole collection. A **G** identifies shared entries so you can remove them while keeping your personal markings. The verse text beneath each reference comes from [Query v3](/api/query/v3/). Select the text or reference to open the verse.

## Deployment marking groups

The [Bookmarks API](/api/bookmarks/v1/) supplies the default public topics. Existing readers can merge matching names and aliases with their own groups. Users can edit topic names and colours, and backups retain the origin of shared entries. See the [topic import logic](https://github.com/getbible/app.getbible.life/blob/HEAD/lib/shared-bookmarks.ts) for how data is matched.

## Interface localization

English source messages live in `lib/i18n.ts`; generated, lazily loaded language packs live in `public/locales/`. The active interface locale is derived from the selected translation's API `lang` value—there is no separate locale preference to become out of sync with the Bible selection. Missing individual messages fall back to English, and historical or low-resource language identifiers without reliable machine-translation support use the complete English pack. Keeping packs as static per-language files avoids adding every language to the initial JavaScript bundle.

To refresh locale coverage after adding or changing an English UI message:

```bash
npm run i18n:generate
npm run typecheck
npm run test:unit
```

The generator reads the live GetBible translation inventory, protects interpolation tokens and project names, and writes deterministic JSON locale data. Generated wording should be reviewed by native speakers before release. Never put scripture, API-provided book names, translation metadata content, or user-created marking names through the UI translator.

## License

Application code is released under the [GNU General Public License v3.0](https://github.com/getbible/app.getbible.life/blob/HEAD/LICENSE) and is maintained by Llewellyn van der Merwe of Vast Development Method. Bible translations retain their own upstream licenses, which the reader displays from each translation's API metadata.

## Contributing and continuous integration

GitHub Actions validates every push and pull request with locked dependency installation, linting, TypeScript checking, unit tests, a production build, and rendered-route tests. See [CONTRIBUTING.md](https://github.com/getbible/app.getbible.life/blob/HEAD/CONTRIBUTING.md) for the local workflow and maintenance guidelines.


## Support and source documentation

For questions about this project, installation, unexpected output, or contributing, use the [single GetBible support desk](https://git.vdm.dev/getBible/support). Include the project, installed release or commit, operating system, relevant API version, and a minimal reproduction. General enquiries can be sent to [getBible@TrueChristian.church](mailto:getBible@TrueChristian.church).

This guide follows the [repository README](https://github.com/getbible/app.getbible.life/blob/HEAD/README.md). Scripture and study resources retain their own source licences; a software licence does not relicense the texts.
