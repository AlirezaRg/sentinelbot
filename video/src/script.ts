export type SceneId =
  | "title"
  | "problem"
  | "counter"
  | "architecture"
  | "detection"
  | "correlation"
  | "ai"
  | "evaluation"
  | "closing";

export type Scene = {
  id: number;
  key: SceneId;
  // Full narration text. Read this aloud and save the recording as
  // public/audio/<lang>/scene-<id>.mp3 — see video/README.md.
  narration: { en: string; fa: string };
  // Short on-screen headline (not read aloud, just shown as a caption).
  caption: { en: string; fa: string };
};

export const VOICE_ID = "3c9d6053-6334-592c-8997-4e325286af3f";

export const script: { scenes: Scene[] } = {
  scenes: [
    {
      id: 1,
      key: "title",
      narration: {
        en: "This is SentinelBot. It watches a Linux server's login attempts, and it tells you when something looks wrong.",
        fa: "این سنتینل‌بات است. تلاش‌های ورود به یک سرور لینوکس را زیر نظر می‌گیرد، و وقتی چیزی مشکوک باشد به تو خبر می‌دهد.",
      },
      caption: {
        en: "What SentinelBot actually does",
        fa: "سنتینل‌بات دقیقاً چیکار می‌کند",
      },
    },
    {
      id: 2,
      key: "problem",
      narration: {
        en: "Every time someone tries to log in over SSH, the server writes a line to its log. Most of these lines are nothing. Somewhere in here, an attacker is trying passwords, one after another.",
        fa: "هر بار کسی بخواهد با اس‌اس‌اچ وارد سرور شود، یک خط در لاگ نوشته می‌شود. بیشتر این خط‌ها چیزی نیستند. ولی یک جایی وسط همین‌ها، یک مهاجم دارد رمزها را یکی‌یکی امتحان می‌کند.",
      },
      caption: {
        en: "Every login attempt writes one log line",
        fa: "هر تلاش ورود، یک خط لاگ می‌سازد",
      },
    },
    {
      id: 3,
      key: "counter",
      narration: {
        en: "SentinelBot's agent reads these lines as they're written. It counts failed attempts from the same address. One. Two. Three. Four. At five failures in five minutes, it stops counting and raises a flag.",
        fa: "ایجنت سنتینل‌بات همین‌طور که این خط‌ها نوشته می‌شوند، آن‌ها را می‌خواند. تلاش‌های ناموفق از یک آدرس را می‌شمارد. یک. دو. سه. چهار. وقتی به پنج تا در پنج دقیقه برسد، شمارش را متوقف می‌کند و یک پرچم بالا می‌برد.",
      },
      caption: {
        en: "5 failures in 5 minutes is the line it watches for",
        fa: "۵ تلاش ناموفق در ۵ دقیقه، همان خطی‌ست که دنبالش است",
      },
    },
    {
      id: 4,
      key: "architecture",
      narration: {
        en: "That's the whole shape of it. An agent on the server reads the logs and forwards them. A central service checks them against rules like this one, scores how serious each finding is, and groups related findings together.",
        fa: "کل شکل کار همین است. یک ایجنت روی سرور لاگ‌ها را می‌خواند و می‌فرستد. یک سرویس مرکزی آن‌ها را با قوانینی مثل همین یکی چک می‌کند، جدی‌بودن هر یافته را امتیاز می‌دهد، و یافته‌های مرتبط را کنار هم می‌گذارد.",
      },
      caption: {
        en: "Agent reads logs → server applies rules → scores → groups",
        fa: "ایجنت لاگ می‌خواند ← سرور قانون اعمال می‌کند ← امتیاز ← گروه‌بندی",
      },
    },
    {
      id: 5,
      key: "detection",
      narration: {
        en: "This is what that flag actually looks like. Eight failed attempts from one address. It crossed the threshold of five, so SentinelBot recorded it, with the address, the count, and a risk score of forty.",
        fa: "این آن پرچم است، دقیقاً همین شکلی. هشت تلاش ناموفق از یک آدرس. از آستانه‌ی پنج رد شده، پس سنتینل‌بات آن را ثبت کرده، همراه با آدرس، تعداد، و امتیاز ریسک چهل.",
      },
      caption: {
        en: "A real recorded detection, not a guess",
        fa: "یک تشخیص واقعی و ثبت‌شده، نه یک حدس",
      },
    },
    {
      id: 6,
      key: "correlation",
      narration: {
        en: "Three minutes later, the same address logs in as root. On its own, that's a second flag. But because it's the same source, SentinelBot links the two together into a single incident, and raises the risk score to sixty.",
        fa: "سه دقیقه بعد، همان آدرس با روت وارد می‌شود. این به‌تنهایی یک پرچم دوم است. ولی چون منبعش یکی است، سنتینل‌بات این دو را به هم وصل می‌کند و یک رخداد واحد می‌سازد، و امتیاز ریسک را به شصت می‌رساند.",
      },
      caption: {
        en: "Two related flags become one incident to review",
        fa: "دو پرچم مرتبط، یک رخداد واحد برای بررسی می‌شوند",
      },
    },
    {
      id: 7,
      key: "ai",
      narration: {
        en: "If you turn it on, an AI assistant can read that incident and write a plain-language summary, so you don't have to decode the fields yourself. It only explains what the rules already found. It doesn't get to decide anything on its own.",
        fa: "اگر روشنش کنی، یک دستیار هوش مصنوعی می‌تواند آن رخداد را بخواند و یک خلاصه‌ی ساده بنویسد، تا خودت مجبور نباشی فیلدها را رمزگشایی کنی. فقط همان چیزی را توضیح می‌دهد که قوانین از قبل پیدا کرده‌اند. خودش هیچ تصمیمی نمی‌گیرد.",
      },
      caption: {
        en: "Optional: AI explains it in plain language",
        fa: "اختیاری: هوش مصنوعی آن را به زبان ساده توضیح می‌دهد",
      },
    },
    {
      id: 8,
      key: "evaluation",
      narration: {
        en: "I tested this with real runs, not promises. Eighty nine detection tests pass. The pipeline handles about twenty one thousand log lines a second, offline. And I'm not going to claim it catches real-world attacks perfectly, because that hasn't been measured yet.",
        fa: "این را با اجراهای واقعی تست کرده‌ام، نه با وعده. هشتاد و نه تست تشخیص پاس می‌شوند. پایپ‌لاین حدود بیست و یک هزار خط لاگ در ثانیه را به‌صورت آفلاین پردازش می‌کند. و ادعا نمی‌کنم که حمله‌های واقعی را بی‌نقص می‌گیرد، چون این هنوز اندازه‌گیری نشده.",
      },
      caption: {
        en: "Tested, measured, and honest about what isn't yet",
        fa: "تست‌شده، اندازه‌گیری‌شده، و صادق درباره‌ی چیزی که هنوز نیست",
      },
    },
    {
      id: 9,
      key: "closing",
      narration: {
        en: "That's SentinelBot: it reads your logs, counts the patterns that matter, and tells you when one crosses the line. It's open source, and the code is on GitHub.",
        fa: "این بود سنتینل‌بات: لاگ‌هایت را می‌خواند، الگوهای مهم را می‌شمارد، و وقتی یکی از خط قرمز رد شود به تو می‌گوید. متن‌باز است، و کدش روی گیت‌هاب است.",
      },
      caption: {
        en: "Open source on GitHub",
        fa: "متن‌باز روی گیت‌هاب",
      },
    },
  ],
};
