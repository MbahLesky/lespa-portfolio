/**
 * The apps on /products.
 *
 * To publish an update, replace the APK in /public/products/<slug>/ with the new
 * one and update `release`. Sign every update with the same key, or phones will
 * refuse to install it over the old version.
 *
 * To add an app, add an entry and put its icon and screenshots in
 * /public/products/<slug>/.
 */
export const products = [
  {
    slug: "zivybb",
    name: "Zivybb",
    category: "Music player",
    platform: "Android",
    tagline: "A music player for the songs on your phone, sorted by mood.",
    description:
      "Zivybb plays the music already stored on your phone. Tag songs with a vibe and it builds playlists to match, then turn any song into a rhythm game and tap along.",
    features: [
      "Vibe tags that turn into playlists on their own",
      "Rhythm mode: tap falling tiles and beat your best score",
      "Visualizer, equalizer, crossfade, speed and pitch",
      "Lyrics, listening insights and a home screen widget",
      "Backups you can export and bring to a new phone",
    ],
    icon: "/products/zivybb/icon.webp",
    // Lifted from the violet in the app icon.
    accentVar: "--project-zivybb",
    screenshots: [
      { src: "/products/zivybb/now-playing-1.15.webp", alt: "Zivybb's Now Playing screen with playback controls and a visualizer." },
      { src: "/products/zivybb/library-1.15.webp", alt: "Zivybb's song library with search, tabs and a mini player." },
      { src: "/products/zivybb/rhythm-1.15.webp", alt: "Zivybb's rhythm mode with tiles falling in four lanes." },
    ],
    requires: "Android 7.0 or newer",
    release: {
      version: "1.15.2",
      date: "2026-12-28",
      size: "45 MB",
      file: "/products/zivybb/zivybb-1.15.2.apk",
      notes: [
        "This version installs as a separate app from 1.5.0. To keep your data, export a backup from the old app, import it here in Settings, under Backup & Restore, then uninstall the old one",
        "Rhythm mode has difficulty levels, long tiles to hold and a full-screen view, and works with two thumbs",
        "Lyrics that follow the song, and a sheet to add your own",
        "Listening insights: your most played songs and vibes",
        "A home screen widget with playback controls",
        "Skipping songs with crossfade on no longer stops the music",
      ],
    },
  },
  {
    slug: "moniilog",
    name: "Moniilog",
    category: "Expense tracker",
    platform: "Android",
    tagline: "Track your income and expenses across cash, bank and Mobile Money.",
    description:
      "Moniilog is a free app that shows how much is in each of your accounts and where your money goes. Use it on Android, in your browser at moniilog.com, or by sending a message on WhatsApp.",
    features: [
      "Cash, bank and Mobile Money accounts in one place, with the total",
      "Record on WhatsApp with a message, a voice note or a photo of a receipt",
      "Analytics by week, month and year",
      "Monthly budgets, transfers with fees, and daily reminders",
      "Income and expense report as a PDF",
      "Share an MTN MoMo payment SMS to the app and it fills in the amount",
      "Works without internet and syncs when you connect",
      "English and French",
    ],
    icon: "/products/moniilog/icon.webp",
    accentVar: "--project-monilog",
    screenshots: [
      { src: "/products/moniilog/home.webp", alt: "Moniilog's Home screen with the current balance, accounts and recent records." },
      { src: "/products/moniilog/add.webp", alt: "Moniilog's Add transaction screen with an amount, categories and an account." },
      { src: "/products/moniilog/analytics.webp", alt: "Moniilog's Analytics screen with a month of spending by week and by category." },
    ],
    requires: "Android 7.0 or newer",
    release: {
      version: "1.7.0",
      date: "2026-12-28",
      size: "75 MB",
      file: "/products/moniilog/moniilog-1.7.0.apk",
      notes: [
        "Get a PDF report of your income and expenses for the dates and accounts you choose",
        "Share an MTN MoMo payment SMS to Moniilog and check the amount and fee before saving",
      ],
    },
  },
  {
    slug: "contact-daily",
    name: "Contact Daily",
    category: "Contact reminders",
    platform: "Android",
    tagline: "Keep in touch with your people, a few each day.",
    description:
      "Contact Daily picks a few people from your contacts each day, starting with those you haven't contacted in a while. Call or message them from the app, note what you talked about, and see it the next time they come up.",
    features: [
      "A fresh list each day, with family coming up more often than acquaintances",
      "Opens WhatsApp, a text or a call, with a message ready to edit",
      "Notes on what you talked about, shown next time",
      "Birthdays from your contacts, and daily reminders with names",
      "A home screen widget showing who is left today",
      "Your contacts and notes stay on your phone, with backups you control",
    ],
    icon: "/products/contact-daily/icon.webp",
    // The blue from the app icon.
    accentVar: "--project-contact-daily",
    screenshots: [
      { src: "/products/contact-daily/today.webp", alt: "Contact Daily's Today screen: a ring of five people, two of them contacted." },
      { src: "/products/contact-daily/people.webp", alt: "Contact Daily's list of today's people with WhatsApp, text and call buttons." },
      { src: "/products/contact-daily/stats.webp", alt: "Contact Daily's Stats screen with the last 30 days and a grid of daily activity." },
    ],
    requires: "Android 7.0 or newer",
    release: {
      version: "1.1.0",
      date: "2026-12-28",
      size: "57 MB",
      file: "/products/contact-daily/contact-daily-1.1.0.apk",
      notes: ["First public release"],
    },
  },
];
