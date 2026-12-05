# SentinelBot video — recording script

Read each line naturally, no rush. Save as the exact filename shown, inside `video/public/audio/en/` or `video/public/audio/fa/`.

---

### Scene 1 — `scene-1.mp3`

**EN:**
This is SentinelBot. It watches a Linux server's login attempts, and it tells you when something looks wrong.

**FA:**
این سنتینل‌بات است. تلاش‌های ورود به یک سرور لینوکس را زیر نظر می‌گیرد، و وقتی چیزی مشکوک باشد به تو خبر می‌دهد.

---

### Scene 2 — `scene-2.mp3`

**EN:**
Every time someone tries to log in over SSH, the server writes a line to its log. Most of these lines are nothing. Somewhere in here, an attacker is trying passwords, one after another.

**FA:**
هر بار کسی بخواهد با اس‌اس‌اچ وارد سرور شود، یک خط در لاگ نوشته می‌شود. بیشتر این خط‌ها چیزی نیستند. ولی یک جایی وسط همین‌ها، یک مهاجم دارد رمزها را یکی‌یکی امتحان می‌کند.

---

### Scene 3 — `scene-3.mp3`

**EN:**
SentinelBot's agent reads these lines as they're written. It counts failed attempts from the same address. One. Two. Three. Four. At five failures in five minutes, it stops counting and raises a flag.

**FA:**
ایجنت سنتینل‌بات همین‌طور که این خط‌ها نوشته می‌شوند، آن‌ها را می‌خواند. تلاش‌های ناموفق از یک آدرس را می‌شمارد. یک. دو. سه. چهار. وقتی به پنج تا در پنج دقیقه برسد، شمارش را متوقف می‌کند و یک پرچم بالا می‌برد.

---

### Scene 4 — `scene-4.mp3`

**EN:**
That's the whole shape of it. An agent on the server reads the logs and forwards them. A central service checks them against rules like this one, scores how serious each finding is, and groups related findings together.

**FA:**
کل شکل کار همین است. یک ایجنت روی سرور لاگ‌ها را می‌خواند و می‌فرستد. یک سرویس مرکزی آن‌ها را با قوانینی مثل همین یکی چک می‌کند، جدی‌بودن هر یافته را امتیاز می‌دهد، و یافته‌های مرتبط را کنار هم می‌گذارد.

---

### Scene 5 — `scene-5.mp3`

**EN:**
This is what that flag actually looks like. Eight failed attempts from one address. It crossed the threshold of five, so SentinelBot recorded it, with the address, the count, and a risk score of forty.

**FA:**
این آن پرچم است، دقیقاً همین شکلی. هشت تلاش ناموفق از یک آدرس. از آستانه‌ی پنج رد شده، پس سنتینل‌بات آن را ثبت کرده، همراه با آدرس، تعداد، و امتیاز ریسک چهل.

---

### Scene 6 — `scene-6.mp3`

**EN:**
Three minutes later, the same address logs in as root. On its own, that's a second flag. But because it's the same source, SentinelBot links the two together into a single incident, and raises the risk score to sixty.

**FA:**
سه دقیقه بعد، همان آدرس با روت وارد می‌شود. این به‌تنهایی یک پرچم دوم است. ولی چون منبعش یکی است، سنتینل‌بات این دو را به هم وصل می‌کند و یک رخداد واحد می‌سازد، و امتیاز ریسک را به شصت می‌رساند.

---

### Scene 7 — `scene-7.mp3`

**EN:**
If you turn it on, an AI assistant can read that incident and write a plain-language summary, so you don't have to decode the fields yourself. It only explains what the rules already found. It doesn't get to decide anything on its own.

**FA:**
اگر روشنش کنی، یک دستیار هوش مصنوعی می‌تواند آن رخداد را بخواند و یک خلاصه‌ی ساده بنویسد، تا خودت مجبور نباشی فیلدها را رمزگشایی کنی. فقط همان چیزی را توضیح می‌دهد که قوانین از قبل پیدا کرده‌اند. خودش هیچ تصمیمی نمی‌گیرد.

---

### Scene 8 — `scene-8.mp3`

**EN:**
I tested this with real runs, not promises. Eighty nine detection tests pass. The pipeline handles about twenty one thousand log lines a second, offline. And I'm not going to claim it catches real-world attacks perfectly, because that hasn't been measured yet.

**FA:**
این را با اجراهای واقعی تست کرده‌ام، نه با وعده. هشتاد و نه تست تشخیص پاس می‌شوند. پایپ‌لاین حدود بیست و یک هزار خط لاگ در ثانیه را به‌صورت آفلاین پردازش می‌کند. و ادعا نمی‌کنم که حمله‌های واقعی را بی‌نقص می‌گیرد، چون این هنوز اندازه‌گیری نشده.

---

### Scene 9 — `scene-9.mp3`

**EN:**
That's SentinelBot: it reads your logs, counts the patterns that matter, and tells you when one crosses the line. It's open source, and the code is on GitHub.

**FA:**
این بود سنتینل‌بات: لاگ‌هایت را می‌خواند، الگوهای مهم را می‌شمارد، و وقتی یکی از خط قرمز رد شود به تو می‌گوید. متن‌باز است، و کدش روی گیت‌هاب است.

---

## Reminders

- File goes at `video/public/audio/en/scene-N.mp3` (English) or `video/public/audio/fa/scene-N.mp3` (Persian) — same number, different folder.
- Any common format works (mp3, wav, m4a → convert to mp3, ogg). Natural pace, no need to match a time limit — each scene automatically stretches to fit your recording.
- Quiet room, mic ~15–20cm away and slightly off-axis. Leave a tiny bit of silence at the start/end of each clip.
- Redo one scene at a time if a take is bad — no need to re-record the others.
- After recording, preview with `npm start` (inside `video/`) or render with `npm run render:en` / `npm run render:fa`.
