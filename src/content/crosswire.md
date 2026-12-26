# CrossWire and the SWORD Project

Get Bible is a front end for the SWORD modules maintained by the [CrossWire Bible Society](https://www.crosswire.org/) and its community. Those modules are the source of truth for the Scripture we distribute.

> **[CrossWire lists getBible among its SWORD front ends](https://wiki.crosswire.org/Frontends:getBible).** The wiki describes our JSON API, our monthly builds and the way we pass corrections on to the websites and applications that use Get Bible.

## Why CrossWire matters to us

We consider CrossWire our most important partner in bringing Scripture to readers. Behind a single chapter on a phone are translators, publishers, Bible societies and volunteers who prepare the text, check it and keep it up to date. We are grateful for the years of work that make that chapter available.

[The SWORD Project](https://www.crosswire.org/sword/) provides a common way to work with these texts. A [SWORD module](https://www.crosswire.org/sword/modules/) packages a particular work, such as a Bible translation, dictionary or commentary, with information about its source. Get Bible makes that work available through web APIs so developers can use it without installing the SWORD engine on every device.

CrossWire’s [work with Bible societies and publishers](https://www.crosswire.org/publishers/) is central to this ministry. Each work has its own permissions. Check the translation’s `distribution_license`, source and attribution in the [v2](https://api.getbible.net/v2/translations.json) or [v3](https://api.getbible.net/v3/translations.json) catalogue. For a dictionary or commentary, read its `metadata.json`. Preserve those credits and follow the terms for the work you use.

## Our monthly commitment

When a maintainer corrects a typo in a module, the correction should reach the person who downloaded that Bible yesterday. The [history of Bible API v1](https://github.com/getbible/v1) explains how independent copies could miss those corrections.

**Every month we check for updates to the CrossWire modules and refresh the APIs that depend on them.** Our [builders](/project/builders/) turn the approved modules into versioned files and publish the hashes that let applications detect changes.

| Builder | What reaches the reader |
| --- | --- |
| [Bible Builder v2](https://github.com/getbible/v2_builder) | Compact [Bible text](/api/bible/v2/) for a whole translation, one book or a single chapter. |
| [Bible Builder v3](https://github.com/getbible/v3_builder) | [Scripture](/api/bible/v3/) with word information, headings, footnotes and cross-references where the module supplies them. |
| [Study Builder v1](https://github.com/getbible/v1_study_builder) | [Dictionaries](/api/dictionaries/v1/) for word study and [commentaries](/api/commentaries/v1/) linked to passages. |

[Query](/api/query/) and [Search](/api/search/) use the corresponding Bible editions. [Bookmarks](/api/bookmarks/) are a separate collection of topics and references. Looking up those references in the current Bible text keeps a reading list up to date.

## Keep your application in sync

**Our APIs are free to use. If you store Scripture or study resources, you must keep your copies in sync with Get Bible.** Offline reading is welcome. Build a refresh step into your application so a download never becomes a permanent, independent edition.

Suppose your reader stores the King James Version and a correction affects John 3. Your application can check three small files before downloading any Scripture. These examples use Bible v2. The same paths under `/v3/` apply to v3 data.

| Check | Look up | What it tells you |
| --- | --- | --- |
| [Translations](https://api.getbible.net/v2/checksum.json) | `kjv` | Has the King James Version changed? |
| [Books in the KJV](https://api.getbible.net/v2/kjv/checksum.json) | `43` | Has John changed? |
| [Chapters in John](https://api.getbible.net/v2/kjv/43/checksum.json) | `3` | Has John 3 changed? |

If the reader saves individual chapters, it can fetch [John 3](https://api.getbible.net/v2/kjv/43/3.json) and verify its [chapter hash](https://api.getbible.net/v2/kjv/43/3.sha). A reader that stores the whole book should refresh the book and its hash together. Invalidate affected copies and update any search index built from the old text. Keep personal notes and bookmarks separate so they survive a correction.

Check the hashes on a schedule and when reconnecting. Honour shorter HTTP cache lifetimes and `no-store`. Refresh eligible cached responses against the source within **30 days**, even when a hash stays the same. Dictionary and commentary downloads use `hashes.json` to identify changed files. See the [download example](/api/bible/v2/#checksum-aware-downloads) and the [full cache policy](https://github.com/getbible/mcp/blob/main/site/v2/cache-policy.md).

## Help us pass on corrections

If you spot a difference, send the [Get Bible support desk](https://git.vdm.dev/getBible/support) the translation or module name, the passage or entry, and the API link. A version or hash helps us compare what you saw with the current module and trace where the difference arose.
