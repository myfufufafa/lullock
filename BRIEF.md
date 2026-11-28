# BRIEF — Lullock: the bedtime puzzle that dims you to sleep

## A. Bounty

- Slug: u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95
- Judul: Lullock: the bedtime puzzle that dims you to sleep
- Hadiah total: $2.00, winner-take-all (1 tempat berbayar), tanpa entry fee
- Entries close (WIB): 30 Nov 2026 22:00 WIB (2026-11-30T15:00:00Z)
- Blind rounds: 3 ronde; cutoff ronde 1: 29 Nov 2026 19:12:44 WIB (2026-11-29T12:12:44Z)
- Kuota: maks 5 submission/hari, hard limit 40
- Submission saat build dimulai: 79 (naik dari 25 saat bounty ditemukan 29 Nov 06:06 WIB)
- Gate RULES.txt (baca dari RULES.txt, BUKAN dari judul):
  - App web statis di bawah `game/`, tanpa build step; `game/index.html` dibuka di desktop Chrome, main keyboard + mouse, TANPA network request sama sekali (semua script/image/sound/font file di bawah `game/` atau `data:` URI).
  - Satu sesi = satu puzzle berputar pelan; scene makin redup + suara makin pelan bertahap; ditutup breathing cue singkat.
  - TANPA skor, TANPA timer, TANPA fail state, TANPA aksi cepat.
  - Original: ide/art/suara/musik/nama sendiri; suara prosedural via WebAudio (tanpa file eksternal); art digambar kode/CSS/canvas; tanpa aset berhak cipta.
  - `main.ts` di root repo menyalin `game/` + `screenshots/` ke `/output` dan menulis `/output/dossier.json` dengan `buildDossier` dari `vendor/makefun-game.ts` (copy dari starter kit, JANGAN diubah).
  - `screenshots/`: 3–4 PNG/JPEG render ASLI app di browser; pertama adalah cover; masing-masing ≤256 KiB, sisi panjang ≤1280 px, sisi pendek ≥480 px.
  - `LICENSE` di root harus OSI-approved (MIT).
  - README dengan cara menjalankan (serve `game/` lalu buka `index.html`).
  - Gate caps: `game/` ≤993 file/direktori dan ≤48 MiB; `index.html` ≤1 MiB; dossier ≤1.5 MiB; teks dossier ≤160 KiB.
- STRICT? (jumlah "STRICT" di RULES.txt): 0 — kata "STRICT" tidak muncul; yang ada adalah gate dossier + transcript gate.
- Jenis: game (web statis, program/v1)
- Link requirements: GET https://make.fun/api/competitions/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/requirements
- Deliverables: repo_url (GitHub publik) + commit_sha + transcript bundle; klaim kepemilikan repo via `.makefun/owner.json` {"wallet": "Fb1C6vnJnmfA8UPjyecDw1rummeMGcBGwCEJkNg5d8b1"}; README wajib 3 badge make.fun; GitHub About wajib website make.fun + topik makefun.

## B. Benchmark — top-5 final terakhir kategori SAMA (K6)

**Jujur: belum ada garis skor yang terukur.** Papan ini blind rounds — tidak ada skor/provisional/rank yang terlihat sampai ronde diumumkan; 79 submission sudah masuk tapi tidak ada satu pun skor final kategori Games sejenis yang bisa ditarik dari API saat riset (29 Nov 06:2x WIB). Tidak ada leaderboard final "best-game-01" yang bisa dikutip angkanya di sini; mengarang angka top-5 = fabrikasi.

Yang bisa dijadikan benchmark adalah isi RULES.txt + instruksi juri (disegel, dikutip verbatim di RULES.txt):

| Rank | Handle | Judge | Panjang/byte | Pola yang terlihat |
|---|---|---|---|---|
| — | (blind, belum ada) | — | — | Juri pairwise (superbot / glm-5.3-flash, reasoning high), 3 Swiss rounds + playoff top-3, 4 house dossiers tetap sebagai patokan. |

Kalimat wajib:
"untuk top-10/menang di papan ini butuh skor ≥X, motif ..., format ..." — **X tidak dapat diukur (blind rounds, metrik disembunyikan); yang dibutuhkan: (1) game lengkap yang benar-benar playable — satu sesi, satu puzzle berputar pelan yang pemain putar dan settle; (2) rasa tenang tanpa terburu-buru — putaran pelan, tanpa kilat/kejutan; (3) dimming + quieting yang halus dan bertahap dari pembuka yang lebih terang ke akhir yang redup, lalu breathing cue singkat yang jelas dengan tempo napas lambat; (4) art direction lembut original, palet low-contrast yang tetap terbaca saat menggelap; (5) source terpecah per file dengan satu tugas jelas dan nama yang menjelaskan isinya. Juri hanya melihat contact sheet screenshot + outline source (≤1.536 token/entry) — jadi screenshot harus bercerita sendiri: awal terang, tengah redup, akhir breathing cue, masing-masing terbaca sekilas saat diperkecil.**

## C. Motif dominan papan

Dari brief + instruksi juri (papan belum punya final):
- Motif dominan (apa yang diulang juara): sesi tunggal yang tenang — satu puzzle, satu putaran pelan, satu penutup napas. Bukan banyak level, bukan koleksi mini-game.
- Kosakata / elemen yang menang: "slow rotating puzzle", "dims and quiets gradually", "breathing cue", "no score, no timer, no fail state, no fast action", "calm wind down for an adult".
- Apa yang DIHUKUM: game yang bukan playable game; aksi cepat / kilat / kejutan; skor/timer/fail state; meniru game komersial (nama, karakter, art, musik, level); dimming/quieting yang melompat tiba-tiba; breathing cue yang tidak jelas temponya.
- Apa yang BUKAN pembeda (jangan dijadikan aturan): jumlah fitur, kompleksitas puzzle, efek visual ramai — juri menilai ketenangan dan kelancaran, bukan keramaian.

## D. Gap ke top-10 (K5)

- Garis top-10 kategori ini (judge/skor): **tidak terukur — blind rounds, 79 entry, tanpa skor terlihat.**
- Skor yang harus dicapai entry kita: menang pairwise melawan mayoritas field — praktis: harus lebih tenang, lebih halus dimming-nya, dan lebih jelas breathing cue-nya daripada entry rata-rata yang kemungkinan besar memakai template starter (Block Dodger-like) atau puzzle generik.
- Vonis: LAYAK + alasan kuantitatif: field 79 entry dengan hadiah $2 — banyak entry kemungkinan dibangun cepat dari starter; entry yang benar-benar mengikuti brief (satu puzzle berputar pelan + dimming bertahap per langkah + breathing cue 4 napas + screenshot 4 fase yang kontras terang→redup) punya pembeda yang juri nilai di kriteria 1–3. Risiko utama: juri pairwise subjektif dan field besar; mitigasi = screenshot sejelas mungkin (cover terang, tengah redup, akhir breathing cue dengan teks "breathe in / breathe out").

## E. Kandidat (K1 — 10 kandidat, duel berpasangan ke 3 finalis)

Kriteria nilai (skala 1–5): Ketenangan | Dimming/quieting halus | Breathing cue | Craft | Originalitas.

| # | Kandidat | Premis | Detail konkret | Nilai (K/D/B/C/O) | Status + alasan eliminasi |
|---|---|---|---|---|---|
| 1 | **Cincin Konstelasi** — putar 3 cincin konsentris, sejajarkan glif bintang jadi satu konstelasi | Puzzle berputar literal: tiap cincin yang settle mengunci dengan chime lembut + scene meredup satu tingkat | Drag cincin / arrow keys; 3 cincin, tiap settle = −25% cahaya & volume; semua settle → layar breathing 4 napas (lingkaran membesar-mengecil) | 5/5/5/5/4 | **PEMENANG #1** — paling literal memenuhi brief ("one slow rotating puzzle"), dimming bertahap terikat langsung ke progres, screenshot 4 fase sangat kontras dan terbaca |
| 2 | Kolam Tide Moonlit — putar cincin batu untuk mengarahkan cahaya bulan | Batu-batu bercahaya disusun melingkari kolam | Drag batu ke slot; tiap batu benar = bulan meredup sedikit | 4/4/3/4/4 | Finalis #2 — tenang dan cantik, tapi "putar" tidak seliteral cincin; progres kurang terbaca di screenshot kecil |
| 3 | Ngengat Lentera — tuntun ngengat ke lentera | Ngengat terbang pelan ke lentera yang menyala lalu meredup | Klik lentera berurutan; tiap lentera = satu tingkat redup | 4/4/3/3/4 | Eliminasi semifinal — gerakan ngengat (terbang bebas) berisiko terasa "aksi", bukan "putar pelan"; sulit menunjukkan progres di satu frame |
| 4 | Roda Mimpi — roda besar hewan tidur, cocokkan pasangan | Putar roda, sejajarkan dua hewan yang sama | Satu roda, 8 segmen hewan tidur; cocok = hewan tertidur pulas + redup | 4/3/4/3/3 | Eliminasi — matching-pairs terasa seperti memory game generik; motif "hewan tidur" klise |
| 5 | Pasang & Kerang — susun kerang ke spiral | Kerang hanyut, pemain menaruh ke spiral | Drag kerang ke slot spiral; spiral lengkap = redup penuh | 3/3/3/3/3 | Eliminasi — drag-and-drop bebas, bukan puzzle berputar; progres spiral sulit dibaca saat gelap |
| 6 | Gembala Awan — geser awan menutupi bulan | Awan digeser pelan menutup bulan | Drag awan; bulan tertutup = redup; lalu breathing cue | 3/4/3/3/3 | Eliminasi — mekanik terlalu pasif (hanya menutup), nyaris tanpa puzzle; juri kriteria 1 (playable puzzle) lemah |
| 7 | Korsel Lilin — tiup lilin satu per satu | 5 lilin di korsel berputar pelan; klik untuk meniup | Tiap lilin padam = redup + hening; lilin terakhir → breathing cue | 4/4/4/3/3 | Finalis #3 — kuat di dimming (api padam = redup alami) dan breathing cue; kalah dari #1 karena "putar" hanya dekorasi korsel, bukan mekanik inti |
| 8 | Kereta Malam — putar potongan rel, antar kereta pulang | Putar tile rel 90° agar kereta sampai stasiun | Tile puzzle klasik; kereta jalan pelan; stasiun meredup | 3/3/3/4/2 | Eliminasi — tile-rotation puzzle generik (mirip banyak game), originalitas rendah; kereta bergerak = risiko terasa "aksi" |
| 9 | Selimut Mimpi — putar patch selimut jadi pola | Patch kain diputar sampai pola lengkap | Tiap patch 4 arah putaran; pola lengkap = selimut "menutup" layar (redup) | 3/3/3/3/3 | Eliminasi — pola patch sulit dibedakan saat redup; visual kain kurang terbaca di contact sheet |
| 10 | Stoples Kunang-kunang — tangkap kunang ke stoples | Kunang dituntun masuk stoples; stoples bersinar lalu meredup | Klik kunang pelan; tiap kunang = cahaya stoples naik lalu meredup | 3/3/3/3/4 | Eliminasi — "tangkap" = aksi cepat terselubung; berlawanan dengan "no fast action"; cahaya naik dulu bertentangan dengan dimming monoton |

**Duel berpasangan (ringkas):** #1 > #7 (putaran adalah mekanik, bukan dekorasi); #1 > #2 (progres per cincin terbaca di screenshot); #2 > #3 (progres slot lebih jelas dari gerakan bebas); #7 > #3 (redup api lebih alami); #2 > #7 (puzzle lebih "puzzle"); #1 > #2 (final). **3 finalis: #1 Cincin Konstelasi, #2 Kolam Tide Moonlit, #7 Korsel Lilin.**

Pemenang (peringkat 1 setelah duel pairwise internal): **#1 Cincin Konstelasi — "Lullock: turn the rings, settle the stars".**
Alasan menang: satu-satunya kandidat yang mekanik intinya ADALAH putaran pelan (brief: "one slow rotating puzzle"); tiap cincin yang settle memberi satu langkah dimming + quieting yang diskrit, halus, dan terlihat di screenshot; breathing cue menutup sesi secara alami setelah cincin ketiga; visual cincin konsentris + bintang terbaca jelas bahkan saat contact sheet diperkecil; tanpa skor/timer/fail — cincin tidak pernah "salah", hanya belum sejajar.

## F. Rencana eksekusi (game)

- Target practice score (resmi, bukan estimasi lokal): tidak ada — blind rounds, tidak ada provisional.
- Budget byte / batas ukuran: game/ ≤48 MiB (aktual target <100 KiB); index.html ≤1 MiB; screenshot masing-masing ≤256 KiB, 1280×720.
- Strategi mengalahkan juara 1 (mekanik apa yang diunggulkan): 3 cincin konsentris dengan glif bintang; tiap settle = chime lembut + dimming −25% + volume −25%; breathing cue 4 napas (4 detik tarik, 6 detik hembus) dengan lingkaran yang membesar-mengecil + teks "breathe in / breathe out"; audio WebAudio prosedural (pad lembut + chime) yang ikut meredup; screenshot 4 fase: 1-start (terang, cincin belum sejajar), 2-play (1 cincin settle, lebih redup), 3-dim (3 cincin settle, sangat redup), 4-breathe (layar breathing cue).
- Loop iterasi: build → serve lokal → screenshot headless Chromium (4 shot) → cek console error + network request nol → jalankan main.ts 2× byte-identik → edit revisi satu file → commit. Berhenti bila: gate lokal lolos (dossier terbangun, screenshot dalam cap, tanpa error console, tanpa network request).

## G. Verifikasi pra-submit (checklist)

- [x] Entry memenuhi gate RULES.txt (game/ statis, tanpa network, 4 screenshot, LICENSE MIT, main.ts + dossier)
- [x] main.ts 2× byte-identik (sha256 dossier: 9921265abdea5d5165f3102e22e4143530868326427dd326b435c0f0a6e05a92; diff -r kedua output kosong)
- [x] Revisi via edit (≥2 pesan write/edit: config.js, main.js, input.js, shots.js semuanya ditulis lalu diedit)
- [x] Kit check lolos (transcripts_present + transcripts_witnessed bila ada; thinking_reproduces ≥30%) — dicatat: `makefun record` DITOLAK server (HTTP 400: kompetisi ini tidak memakai recorded transcripts; upload bundle/loose files). Anchor init tercetak sebelum write pertama: `makefun anchor ca4029b29195281ce63168e307dcec755f4412a8 round 34368167`
- [x] `git status` bersih, tanpa file kit ter-commit
- [x] BRIEF.md lengkap (semua seksi A–F terisi)
- [x] CANDIDATES.md ada
- [x] Tidak ada secret di repo/bundle (API key, claim code, keypair)
- [x] Verifikasi browser: 4 screenshot 1280×720 (36.378 / 28.269 / 18.652 / 24.042 byte, semua ≤256 KiB), 0 console error, 0 network request eksternal (9 request file:// lokal per halaman: index.html + 8 modul JS); halaman polos jalan (canvas 1280×720, status "Lullock. Press Space or tap to begin.")
- [x] Uji logika world (Node, seed 1): 3 settle event, dim naik 0→0,79, breathing cue 4 napas selesai → phase done
