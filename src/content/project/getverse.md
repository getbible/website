# GetVerse — Scripture in the terminal

GetVerse is a pair of Bash scripts for reading a passage or looking up a book name. They use the [Bible v2 API](/api/bible/v2/) and print plain text.

[Repository](https://github.com/getbible/getverse) · [Support](https://git.vdm.dev/getBible/support) · [All projects](/project/)

## Read a passage

With Git, Bash, curl and jq installed, clone the repository and request three verses in the King James Version.

```bash
git clone https://github.com/getbible/getverse.git
cd getverse
bash src/chapter.sh 'John 3:16-18' kjv
```

The script prints one verse per line with the verse number first. The first argument selects verses within a single chapter. The second is the abbreviation from [translations.json](https://api.getbible.net/v2/translations.json) and defaults to `kjv`.

## Work across languages

Use the exact name from that edition’s [book list](https://api.getbible.net/v2/kjv/books.json) or its book number. John is book 43. From the same checkout, ask for the reference label, then print the selected verses.

```bash
bash src/name.sh '43 3:16,18' kjv
bash src/chapter.sh '43 3:16,18' kjv
```

The first command prints `John 3:16,18`. Change the abbreviation in both commands to use another edition’s name and text. The scripts fetch live data and need a connection.

For selections spanning several chapters, use the [Query API](/api/query/). For local files and full-text search, see [Librarian](/project/librarian/). If you save or publish the output, retain the translation details and [keep the text in sync](/crosswire/).
