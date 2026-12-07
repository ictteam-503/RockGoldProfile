# Rock Gold Trading — NFC card

Double-sided NFC card that opens the company website when tapped (NFC) or scanned (QR).

![Front and back](output/mockup-front-and-back.png)

## Files to send to the printer

| File                                  | What it is                                                                               |
| ------------------------------------- | ---------------------------------------------------------------------------------------- |
| `output/rock-gold-nfc-card-PRINT.pdf` | **Print file.** Page 1 = front, page 2 = back. Vector text, bleed included.              |
| `output/front-300dpi-with-bleed.png`  | Front, 300 DPI raster (1088 × 713 px), for printers that want images                     |
| `output/back-300dpi-with-bleed.png`   | Back, 300 DPI raster                                                                     |
| `output/*-PROOF-guides.png`           | Proof only — blue = trim/cut line (rounded corners), pink = safe area. **Do not print.** |
| `output/mockup-front-and-back.png`    | Presentation preview                                                                     |

## Print specification

| Item             | Spec                                                                      |
| ---------------- | ------------------------------------------------------------------------- |
| Card size (trim) | CR80 — 3.375 × 2.125 in (85.6 × 54 mm), standard credit-card size         |
| Document size    | 3.625 × 2.375 in (92.1 × 60.3 mm) = trim + 1/8 in (3.2 mm) bleed per side |
| Safe area        | All text and logos are at least 3.5 mm inside the trim line               |
| Corners          | Rounded, 1/8 in (3.2 mm) radius — standard for PVC cards                  |
| Sides            | 2 (front + back), full colour                                             |
| Material         | White PVC NFC card, matte or soft-touch finish recommended                |
| NFC chip         | NTAG213 is enough for a website link (NTAG215/216 also fine)              |
| Crop marks       | None in the file — bleed is built in                                      |

### Colours

The file is RGB. Ask the printer for a proof and match to these brand values:

| Colour    | HEX       | RGB           | Approx. CMYK (confirm on proof)     |
| --------- | --------- | ------------- | ----------------------------------- |
| Burgundy  | `#8E2029` | 142, 32, 41   | 0, 90, 80, 40                       |
| Off-white | `#FBFAF6` | 251, 250, 246 | 0, 0, 2, 1 (or plain white)         |
| Charcoal  | `#171717` | 23, 23, 23    | 0, 0, 0, 95 (rich black not needed) |

Do not use metallic or foil inks over the whole card — metal layers can block the NFC signal.

## Programming the NFC chip

Tell the printer to **encode the chip with one NDEF URL record**:

```
https://rockgoldtrading.com
```

…and to **lock** the chip after writing (so nobody can overwrite it).

To program blank cards yourself: install **NFC Tools** (Android / iPhone) → _Write_ → _Add a record_ →
_URL / URI_ → enter the link → _Write_ → hold the card to the back of the phone. Test with another phone,
then use _Other → Lock tag_ only when you're sure the link is final (locking is permanent).

## The QR code and link

The QR code and the link printed on the front both point to **https://rockgoldtrading.com** (the
official website listed in the company profile). The QR uses high error correction (Q, 25%) and was
decode-tested from the 300 DPI file.

If the new website goes live on a different address, regenerate everything with the final URL —
**the QR code, printed link and NFC chip must all match**:

```bash
cd design/nfc-card
npm install
npm run build -- https://your-final-address.com
```

Requires Google Chrome or Microsoft Edge installed (or set `CHROME_PATH`). Design source:
`card.html` (layout, text, colours) and `assets/` (official logos cut from the company profile).
