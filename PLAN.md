# PLAN — Boost X Daily 20261209

## Langkah
1. ✅ Requirements segar dibaca (entry_fee null, entries_close 2026-12-10T20:00Z) + kit diunduh.
2. ✅ SPEC.md + PLAN.md + frozen scorer (file ini + scorer di bawah).
3. ✅ Pool posts: 4 post @makefunai terbaru di atas floor 2130102330930467037 terverifikasi via FxTwitter API (api.fxtwitter.com/makefunai/status/<id>).
4. ✅ Play code edisi ini terverifikasi via API: makefun-mango-violin-leaf (n=0). Kode edisi 1208/1207 TIDAK berlaku di sini.
5. ✅ Draft 4 post (kata-kata berbeda, tiap post bawa make.fun/@makefunai + play code makefun-mango-violin-leaf), masing-masing quote/reply ke pool post berbeda — lihat drafts.md.
6. 🔄 POST dari @Sukasukajapane + like tiap pool post — MENUNGGU PENGGUNA (X 403 di cloud; posting manual dari HP). Setelah 4 URL post diterima, isi POSTS.json, lanjut langkah 7–10. JANGAN submit tanpa post.
7. Build repo baru calonrajaofficial/boost-x-daily-20261209 (main.ts + POSTS.json + README 3 badge + LICENSE MIT + .makefun/owner.json), 1 commit, push; set About (homepage bounty + topik makefun).
8. Uji lokal main.ts 2× (byte-identik).
9. Bundle transkrip (hanya sesi pasca-pembukaan) → kit check sampai ok:true.
10. Cek kuota (kit status) → submit --keypair → poll sampai checked → simpan claim code (file lokal mode 600 + Drive "make.fun - Kode Klaim"; nilai kode TIDAK di laporan/chat/memory).
11. Update registry builds-in-progress.md → SUBMITTED + laporan ke chat.

## Frozen scorer (TIDAK BOLEH diubah builder)
- Skor = 2×(repost+quote post kita) + 1×(like post kita), dibaca FxTwitter saat deadline.
- Validasi format (sebelum submit): 4 URL post @Sukasukajapane, tiap URL quote/reply ke pool post berbeda (id ≥ 2130102330930467037), tiap teks bawa make.fun/@makefunai + play code makefun-mango-violin-leaf, kata-kata berbeda antar post dan berbeda dari post edisi 1207/1208, tiap pool post sudah di-like @Sukasukajapane, semua post dalam jendela 2026-12-09T20:00Z–2026-12-10T20:00Z.
- Kit check harus ok:true sebelum submit. Submit SELALU --keypair.

## Stop rules
- Fee > $0 → STOP. Deadline lewat → STOP. Pool post tidak ditemukan → STOP dan laporkan.
- Posting X gagal → draf + laporkan, JANGAN submit tanpa post.
- Kit check tidak ok:true → perbaiki sampai hijau, jangan submit.
