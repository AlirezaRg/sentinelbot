# SentinelBot video

A ~2 to 3 minute explainer video built with [Remotion](https://remotion.dev), in English and Persian. Every number and screen shown in it comes from the real project (`docs/results/`, `docs/laboratory-experiments.md`, `docs/evaluation.md`) — nothing is invented.

The visuals are code (no screen recording needed). You record the narration yourself; each scene's length automatically matches the length of your recording.

## 1. Install

```bash
cd video
npm install
```

## 2. Preview without recording anything

The project ships with 4-second silent placeholder clips in `public/audio/en/` and `public/audio/fa/`, so you can open the Studio and see the visuals immediately:

```bash
npm start
```

This opens Remotion Studio in the browser. Pick `SentinelBotEN` or `SentinelBotFA` from the sidebar.

## 3. Record the narration

Read each line below aloud, in one take if you can, at a natural pace — don't rush to hit a time target, the video adapts to you. Save each as an **mp3** (or wav/ogg — Remotion plays all of them) at the exact path shown. A phone voice memo app or OBS works fine; just keep it reasonably quiet and consistent in volume across clips.

Full text is also in [`src/script.ts`](src/script.ts) (`narration.en` / `narration.fa` per scene) if you want it in one file to read from.

This version is built as a walkthrough of one real attack, not a logo/pitch reel — each scene shows a concrete mechanic (the counter scene literally counts 1 to 8 and flips red exactly when the rule fires).

| # | File (English) | File (Persian) | Read this |
| - | - | - | - |
| 1 | `public/audio/en/scene-1.mp3` | `public/audio/fa/scene-1.mp3` | **EN:** This is SentinelBot. It watches a Linux server's login attempts, and it tells you when something looks wrong.<br>**FA:** این سنتینل‌بات است. تلاش‌های ورود به یک سرور لینوکس را زیر نظر می‌گیرد، و وقتی چیزی مشکوک باشد به تو خبر می‌دهد. |
| 2 | `scene-2.mp3` | `scene-2.mp3` | **EN:** Every time someone tries to log in over SSH, the server writes a line to its log. Most of these lines are nothing. Somewhere in here, an attacker is trying passwords, one after another.<br>**FA:** هر بار کسی بخواهد با اس‌اس‌اچ وارد سرور شود، یک خط در لاگ نوشته می‌شود. بیشتر این خط‌ها چیزی نیستند. ولی یک جایی وسط همین‌ها، یک مهاجم دارد رمزها را یکی‌یکی امتحان می‌کند. |
| 3 | `scene-3.mp3` | `scene-3.mp3` | **EN:** SentinelBot's agent reads these lines as they're written. It counts failed attempts from the same address. One. Two. Three. Four. At five failures in five minutes, it stops counting and raises a flag.<br>**FA:** ایجنت سنتینل‌بات همین‌طور که این خط‌ها نوشته می‌شوند، آن‌ها را می‌خواند. تلاش‌های ناموفق از یک آدرس را می‌شمارد. یک. دو. سه. چهار. وقتی به پنج تا در پنج دقیقه برسد، شمارش را متوقف می‌کند و یک پرچم بالا می‌برد. |
| 4 | `scene-4.mp3` | `scene-4.mp3` | **EN:** That's the whole shape of it. An agent on the server reads the logs and forwards them. A central service checks them against rules like this one, scores how serious each finding is, and groups related findings together.<br>**FA:** کل شکل کار همین است. یک ایجنت روی سرور لاگ‌ها را می‌خواند و می‌فرستد. یک سرویس مرکزی آن‌ها را با قوانینی مثل همین یکی چک می‌کند، جدی‌بودن هر یافته را امتیاز می‌دهد، و یافته‌های مرتبط را کنار هم می‌گذارد. |
| 5 | `scene-5.mp3` | `scene-5.mp3` | **EN:** This is what that flag actually looks like. Eight failed attempts from one address. It crossed the threshold of five, so SentinelBot recorded it, with the address, the count, and a risk score of forty.<br>**FA:** این آن پرچم است، دقیقاً همین شکلی. هشت تلاش ناموفق از یک آدرس. از آستانه‌ی پنج رد شده، پس سنتینل‌بات آن را ثبت کرده، همراه با آدرس، تعداد، و امتیاز ریسک چهل. |
| 6 | `scene-6.mp3` | `scene-6.mp3` | **EN:** Three minutes later, the same address logs in as root. On its own, that's a second flag. But because it's the same source, SentinelBot links the two together into a single incident, and raises the risk score to sixty.<br>**FA:** سه دقیقه بعد، همان آدرس با روت وارد می‌شود. این به‌تنهایی یک پرچم دوم است. ولی چون منبعش یکی است، سنتینل‌بات این دو را به هم وصل می‌کند و یک رخداد واحد می‌سازد، و امتیاز ریسک را به شصت می‌رساند. |
| 7 | `scene-7.mp3` | `scene-7.mp3` | **EN:** If you turn it on, an AI assistant can read that incident and write a plain-language summary, so you don't have to decode the fields yourself. It only explains what the rules already found. It doesn't get to decide anything on its own.<br>**FA:** اگر روشنش کنی، یک دستیار هوش مصنوعی می‌تواند آن رخداد را بخواند و یک خلاصه‌ی ساده بنویسد، تا خودت مجبور نباشی فیلدها را رمزگشایی کنی. فقط همان چیزی را توضیح می‌دهد که قوانین از قبل پیدا کرده‌اند. خودش هیچ تصمیمی نمی‌گیرد. |
| 8 | `scene-8.mp3` | `scene-8.mp3` | **EN:** I tested this with real runs, not promises. Eighty nine detection tests pass. The pipeline handles about twenty one thousand log lines a second, offline. And I'm not going to claim it catches real-world attacks perfectly, because that hasn't been measured yet.<br>**FA:** این را با اجراهای واقعی تست کرده‌ام، نه با وعده. هشتاد و نه تست تشخیص پاس می‌شوند. پایپ‌لاین حدود بیست و یک هزار خط لاگ در ثانیه را به‌صورت آفلاین پردازش می‌کند. و ادعا نمی‌کنم که حمله‌های واقعی را بی‌نقص می‌گیرد، چون این هنوز اندازه‌گیری نشده. |
| 9 | `scene-9.mp3` | `scene-9.mp3` | **EN:** That's SentinelBot: it reads your logs, counts the patterns that matter, and tells you when one crosses the line. It's open source, and the code is on GitHub.<br>**FA:** این بود سنتینل‌بات: لاگ‌هایت را می‌خواند، الگوهای مهم را می‌شمارد، و وقتی یکی از خط قرمز رد شود به تو می‌گوید. متن‌باز است، و کدش روی گیت‌هاب است. |

Replace the matching placeholder file in `public/audio/en/` or `public/audio/fa/` with your recording (same filename). You don't have to do both languages at once — `SentinelBotEN` only reads from `public/audio/en/`, `SentinelBotFA` only from `public/audio/fa/`.

Tips:
- Record somewhere quiet; a closet full of clothes or a small room with soft furnishing beats an echoey room.
- Keep the mic 15-20 cm away and off to the side a little, to soften "p" and "b" pops.
- Leave half a second of silence at the start and end of each clip — the video already adds its own small pad, but a clean take avoids an abrupt cut.
- If a take is bad, just re-record that one scene's file. You don't need to redo the others.

## 4. Preview with your real narration

```bash
npm start
```

Reopen (or refresh) the composition in Studio — each scene now stretches or shrinks to match your recording's length automatically (see `calculateMetadata` in `src/Root.tsx`).

## 5. Render

```bash
npm run render:en     # -> out/sentinelbot-en.mp4
npm run render:fa     # -> out/sentinelbot-fa.mp4
npm run render:all    # both
```

Rendering uses your system's installed Chrome (`remotion.config.ts`) instead of downloading Remotion's own copy, because this machine's sandbox could not complete that download. If you render on a different machine and hit a "could not download Chrome Headless Shell" error, either let it download (needs working internet) or edit the `Config.setBrowserExecutable(...)` path in `remotion.config.ts` to point at your installed Chrome or Edge.

## What's already verified

This project was rendered end-to-end with the placeholder silent clips before being handed off — both `SentinelBotEN` and `SentinelBotFA` render without errors, all 8 scenes, transitions, and the bilingual captions. What's left is only swapping in your real narration.

## Project layout

```
video/
├── src/
│   ├── script.ts          # narration + on-screen captions, source of truth
│   ├── Root.tsx            # the 2 compositions (EN/FA) + duration calculation
│   ├── Video.tsx            # scene sequencing, transitions, audio wiring
│   ├── theme.ts             # colors/fonts
│   ├── durations.ts         # reads each audio file's length
│   ├── components/          # Caption, Panel, useEnter (shared helpers)
│   └── scenes/               # one file per scene (Title, Problem, Architecture, …)
├── public/audio/en/         # your English recordings go here
├── public/audio/fa/         # your Persian recordings go here
└── out/                      # rendered .mp4 files (gitignored)
```

## Changing anything

- **Wording**: edit `src/script.ts` (`narration` for voiceover text, `caption` for the short on-screen text — captions are not read aloud, so reword them freely without re-recording).
- **Numbers/claims**: everything shown (85/89/115 tests, ~21,000 lines/sec, risk score 60, the 8-failure example) is pulled from `docs/results/` and `docs/laboratory-experiments.md`. If those change, update the scene components in `src/scenes/` to match — don't let the video drift from what's actually measured.
- **Visuals/colors**: `src/theme.ts`.
- **Pacing**: `HEAD_PAD_SECONDS` / `TAIL_PAD_SECONDS` in `src/durations.ts`, and `TRANSITION_FRAMES` in `src/Video.tsx`.
