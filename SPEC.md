# SPEC — Boost X Daily 20261209 (boost-x-daily-20261209-2000)

Disusun 2026-12-10 03:3x WIB, sesi pasca-pembukaan (bounty buka 2026-12-09T20:00:00Z).

## Bounty (requirements segar 2026-12-10 03:2x WIB)
- Slug: `boost-x-daily-20261209-2000` — "Boost make.fun's newest posts on X"
- Hadiah: $100 total, 50 tempat (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6–14 $2, 15–50 $1). Escrow onchain USDC, funded penuh.
- Entry fee: **null (tanpa fee)** — terverifikasi dari requirements.
- Deadline submit: 2026-12-10T20:00:00Z = **11 Des 2026 03:00 WIB**. Hasil 24 Des 23:00 UTC.
- Status: open. Harness: program/v1. Akun: @calon-raja, wallet 32jXGvBUC87f7AxEXH93ao1bt6WqXZ1fBz99tVmrsshx.
- Kit: ~/workspace/makefun/boost-x-daily-20261209-kit/boost-x-daily-20261209-2000-kit/ (kit.json bundle_sha256 9fa3d42a85ab8e7747776076b95162604b24e42e3e6a46f9bce6067d536191ab).
- Node: v24.22.1 (≥22.18 ✓).

## Format entri (RULES.txt kit + requirements check entry_link)
- 4 post dari SATU akun X publik @Sukasukajapane, masing-masing quote (Repost→Quote) ATAU reply langsung ke SATU pool post @makefunai yang BERBEDA.
- Pool: semua post @makefunai dengan id ≥ floor **2130102330930467037** (https://x.com/makefunai/status/2130102330930467037, Creator Hunter, 8 Des 00:49 UTC). Repost polos @makefunai dan reply @makefunai ke akun lain BUKAN pool. Post baru @makefunai selama bounty buka ikut masuk pool.
- 4 pool post TERVERIFIKASI via FxTwitter API 10 Des 03:2x WIB (4 post @makefunai terbaru di atas floor):
  1. 2130477149844885549 — Amy, Chris Raroque, iOS calorie tracker seperti Apple Notes, ~$3.4K MRR Sep 2026.
  2. 2130517402744131860 — Cloud Media Shrinker, Daniel Yakobian, app $9.99 kompres video iCloud Photos, $4,630 penjualan 29 hari pertama.
  3. 2130578511681470745 — Solo, Aaron Francis, desktop app menjalankan coding agent, tanpa pernah buka IDE, hampir $11K penjualan s.d. Mar 2026.
  4. 2130624450911736060 — Heyron, Robby Houston, bukan programmer, hosted AI agent $49/bulan, $327,837 Stripe-verified all-time revenue.
  Detail teks + draf: `boost-x-daily-20261209-build/drafts.md`.
- Cadangan pool (terverifikasi, FLOOR): 2130102330930467037 — Creator Hunter, Paulius Masalskas, Bolt + Cursor, $30K dalam 7 bulan pertama.
- Tiap post WAJIB membawa make.fun (link/tulisan) atau @makefunai + SATU play code edisi ini.
- **Play code edisi ini: `makefun-mango-violin-leaf`** (GET /api/competitions/:slug/play-code?n=0, terverifikasi 10 Des 03:3x WIB via header X-API-Key). Kode lain edisi ini: n=1 makefun-mural-flame-clipper, n=2 makefun-nest-shrub-doorway, n=3 makefun-prism-bandana-cookie. JANGAN pakai play code kemarin (makefun-newt-salad-cinnamon, edisi 1208) dan JANGAN pakai play code 1207 (makefun-bench-shrimp-goose), dan JANGAN pakai referral code q42h6nem.
- Like tiap pool post yang dijawab, dari @Sukasukajapane, SEBELUM submit; like dipertahankan sampai hasil keluar.
- Tiap post kata-katanya BERBEDA (distinct_text): setelah link/make.fun/@tag/play code/emoji/tanda baca disisihkan, kata-kata tiap post harus unik — tidak sama dengan post lain dalam entri ini, post entri lain di bounty ini, atau post entri kita 30 hari terakhir (edisi 1207 + 1208 dicek, tidak ada pengulangan kata).
- Jendela posting: setelah 2026-12-09T20:00:00Z dan sebelum 2026-12-10T20:00:00Z.
- Post standalone, repost polos, reply-ke-reply, atau hanya link ke pool post = TIDAK TERHITUNG.
- `POSTS.json`: `{"posts": ["https://x.com/Sukasukajapane/status/<id>", ...]}` — 4 URL bersih tanpa query param. SAAT INI MASIH TEMPLATE `{"posts": []}` — URL baru diisi SETELAH pengguna posting manual dari HP (X 403 di cloud). JANGAN submit tanpa post.

## Skor (frozen scorer)
- Skor = 2 × (repost + quote post KITA) + 1 × (like post KITA), dibaca via FxTwitter saat deadline. Reply tidak menggerakkan skor. Tie-break: views total lalu receipt lebih awal.
- Edisi kemarin: skor tim 6 vs cutoff 18, rank 62. Bottleneck = jangkauan akun X, bukan format. Target realistis: masuk 50 besar ($1) bila reach memungkinkan.
- JANGAN beli engagement (diskualifikasi).

## Repo
- Baru: `calonrajaofficial/boost-x-daily-20261209`, dibuat SETELAH pembukaan (oleh parent, BUKAN dari run ini).
- Isi: main.ts (copy POSTS.json → /output), POSTS.json, README.md (3 badge make.fun di atas), LICENSE MIT, .makefun/owner.json (wallet 32jXGvBUC87f7AxEXH93ao1bt6WqXZ1fBz99tVmrsshx).
- About: homepage halaman bounty + topik makefun.

## Tes pemahaman (3 tes TAHAP I)
1. SPEC ditulis ulang: format di atas — 4 quote/reply ke pool post berbeda + like + play code + distinct text.
2. Restatement: entri = 4 post X @Sukasukajapane; skor hanya dari engagement PADA post kita (repost/quote 2, like 1); like kita ke pool post adalah syarat validasi, bukan skor.
3. Tanya-jawab "apa yang terjadi bila...?":
   - Bila 2 post menjawab pool post yang sama → entri ditolak (satu post per pool post).
   - Bila post tanpa play code → ditolak (tiap post wajib bawa play code edisi ini, makefun-mango-violin-leaf).
   - Bila kata-kata 2 post sama setelah penyisihan → ditolak (distinct_text).
   - Bila pool post belum di-like saat submit → ditolak (entry_link).
   - Bila post dibuat sebelum 10 Des 03:00 WIB → di luar jendela, tidak dihitung.
   - Bila X 403 di cloud browser → posting gagal; simpan draf + minta pengguna posting manual dari HP; JANGAN submit tanpa post.
