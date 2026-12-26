# getBible for XTEINK

Read Scripture on an XTEINK e-reader, carry whole Bibles offline and share a passage with a phone. The Lua app runs on the X4 Classic, X4 Pro, X4 Neo and X6 with compatible Gancao firmware.

[Get the app on XTEINK](https://inkapp.xteink.com/2022-getbible) · [Repository](https://github.com/getbible/xtapp) · [Support](https://git.vdm.dev/getBible/support) · [All projects](/project/)

## Start reading

The first time you open getBible, it uses the device language to choose a Bible for today’s Scripture. The King James Version is the fallback. If you start without a connection, a copy of John 3 is bundled with the reader. On later visits, the reader remembers your Bible, verse and place on the page.

| Action | Physical buttons | Touch screen |
| --- | --- | --- |
| Open the menu | Press Back while reading | Tap the three lines |
| Choose a passage | Open **Books and chapters** from the menu | Tap the reference |
| Turn a page | Press Left or Right | Swipe or tap a footer arrow |
| Select a verse | Press Up or Down, then OK | Tap the verse number or text |
| Search | Choose **Search** from the menu | Tap the magnifying glass |

Use **Settings → Reading controls** to adjust the buttons on your device. You can also change the text size and switch between continuous paragraphs and one verse per line.

## Take a Bible offline

1. Open **Menu → Translations**, choose a Bible and select **Open**. If your edition needs a font, follow the prompts under **More translations**. The current XTApp text renderer supports left-to-right editions.
2. While connected, open **Downloads** and choose **Download book** or **Download translation**. Keep the app open during the transfer. If interrupted, repeat the command to resume.
3. Check **Saved chapters** before leaving Wi-Fi. Underlined chapters in the chapter grid are available locally.

Search normally uses [Search v2](/api/search/v2/) with your selected Bible and filters. Choose **Offline** to search only saved chapters. The same local search is available if the connection fails. Open a result to read the verse, then return to Search to pick up where you left off.

## Study and share a passage

- **Bookmarks** brings personal and [shared topics](/api/bookmarks/v1/) together. A verse can belong to several topics. Switch translations to read it in another Bible. Topic lists show the text below each reference, drawing on saved chapters first and [Query v2](/api/query/v2/) for missing verses.
- **Notes** appear beneath a verse and stay with the edition you annotated. Notes and personal bookmarks stay on the reader.
- **Dictionary** lets you select a word or enter a Strong’s number. In **Commentary**, pin a favourite, download a title for offline study or follow a linked Scripture reference. See the [Dictionaries](/api/dictionaries/v1/) and [Commentaries](/api/commentaries/v1/) APIs.
- **Share** turns one verse, a range or several verses in the same chapter into a QR code, even offline. Scan it with a phone to open a passage such as [Hebrews 7:4–5](https://getbible.life/kjv/Hebrews/7/4-5). Only the translation and public reference travel in the link.

## Daily Scripture and the sleep screen

Choose **Set as favorite** on a verse, then open **Settings → Sleep screen** to preview a favourite or the daily verse. On devices with Dynamic Desk, the XTEINK phone app can also add a getBible tile that opens your last reading position.

## How downloads stay current

The reader uses the compact [Bible v2](/api/bible/v2/) files. After seven days, a connected Bible request checks the translation index. A changed translation hash leads to book checks, then chapter checks for individually saved chapters in changed books. For bulk downloads the reader fetches the changed book and reuses identical chapters. A failed check leaves the saved text available.

Open **Translations → select an edition → Translation details** to see its source, version, attribution and licence. Read how [CrossWire and the SWORD Project](/crosswire/) supply the modules behind these editions.

## Test the app

The [repository guide](https://github.com/getbible/xtapp#test-preview-and-distribute) lists the Lua and command-line requirements. Run the offline checks from a local checkout.

```bash
git clone https://github.com/getbible/xtapp.git
cd xtapp
bash scripts/check.sh
```

The build produces a source archive for XTApp Studio. For device installation, use the [XTEINK store listing](https://inkapp.xteink.com/2022-getbible). The [source licence](https://github.com/getbible/xtapp/blob/HEAD/LICENSE) covers the app code. Interface resources, translations and study modules retain their [own notices](https://github.com/getbible/xtapp#sources-and-notices).
