/**
 * The apps on /products.
 *
 * To publish an update, replace the APK in /public/products/<slug>/ with the new
 * one and update `release`. Sign every update with the same key, or phones will
 * refuse to install it over the old version.
 *
 * To add an app, add an entry and put its icon and screenshots in
 * /public/products/<slug>/. It gets its own page at /products/<slug> and a place
 * in the sitemap. `heading` and `seo` hold the phrases people search for.
 *
 * An app with more than one file to download lists them in `release.downloads`
 * instead of `release.file`, each with its own size and install steps.
 *
 * An app that isn't out yet has a `status` and no `release`. Its page shows the
 * status in place of the download. To launch it, swap `status` for `release`.
 */
export const products = [
  {
    slug: "zivybb",
    name: "Zivybb",
    heading: "Offline music player for Android",
    seo: {
      title: "Zivybb: Offline Music Player for Android",
      description:
        "Free offline music player for Android. Zivybb plays the songs on your phone, builds playlists by mood and turns any song into a rhythm game. Download the APK.",
    },
    category: "Music player",
    platform: "Android",
    // schema.org category, read by search engines only.
    appCategory: "MultimediaApplication",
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
    // Its page at /work/<slug>.
    caseStudy: "monilog",
    heading: "Expense tracker for cash, bank and Mobile Money",
    seo: {
      title: "Moniilog: Expense Tracker for Mobile Money",
      description:
        "Free income and expense tracker for cash, bank and Mobile Money, including MTN MoMo. Works offline on Android, on the web and on WhatsApp.",
    },
    category: "Expense tracker",
    platform: "Android",
    // schema.org category, read by search engines only.
    appCategory: "FinanceApplication",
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
    heading: "Keep in touch app with daily contact reminders",
    seo: {
      title: "Contact Daily: Personal CRM & Keep in Touch App",
      description:
        "Free Android app that reminds you who to call or message each day. Contact Daily keeps notes and birthdays, like a personal CRM for friends and family.",
    },
    category: "Contact reminders",
    platform: "Android",
    // schema.org category, read by search engines only.
    appCategory: "LifestyleApplication",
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
  {
    slug: "quoteify",
    name: "Quoteify",
    heading: "Quote maker app for Android",
    seo: {
      title: "Quoteify: Quote Maker App for Android",
      description:
        "Free quote maker for Android. Write or save quotes, style them with templates, fonts and photos, and share them as images for posts and stories.",
    },
    category: "Quote cards",
    platform: "Android",
    // schema.org category, read by search engines only.
    appCategory: "LifestyleApplication",
    tagline: "Write quotes, keep the ones you love, and turn them into cards to share.",
    description:
      "Quoteify keeps your own quotes and your favorites in one place. Style any of them with a template, a gradient or a photo, then share it as text or as an image sized for a post or a story.",
    features: [
      "Your own quotes, favorites and new ones to discover",
      "Card templates, fonts, gradients and free photos",
      "Images sized for posts and stories",
      "Tags, search and sorting",
      "A quote of the day on your home screen, with an optional daily notification",
      "Your quotes stay on your phone, with backups and CSV files when you want them",
      "English, French and Spanish",
    ],
    icon: "/products/quoteify/icon.webp",
    // The vermilion from the app icon.
    accentVar: "--project-quoteify",
    screenshots: [
      { src: "/products/quoteify/my-quotes.webp", alt: "Quoteify's My quotes screen with quotes on colored cards and tags to filter by." },
      { src: "/products/quoteify/templates.webp", alt: "Quoteify's Customize screen with a quote on a sunset gradient and a row of templates." },
      { src: "/products/quoteify/discover.webp", alt: "Quoteify's Discover screen with the quote of the day and more quotes by topic." },
    ],
    requires: "Android 7.0 or newer",
    release: {
      version: "1.1.0",
      date: "2026-12-30",
      size: "76 MB",
      file: "/products/quoteify/quoteify-1.1.0.apk",
      notes: [
        "Back up everything to one file, and restore it on this phone or a new one",
        "Instructions and an example file for importing your own quotes",
        "Settings grouped so they're easier to find",
      ],
    },
  },
  {
    slug: "pocketdeck",
    name: "PocketDeck",
    heading: "Use your phone as a webcam, touchpad and remote for your PC",
    seo: {
      title: "PocketDeck: Phone as PC Webcam, Touchpad and Remote",
      description:
        "Free app that turns your Android phone into a webcam, touchpad, keyboard and slide remote for Windows 10 and 11, over Wi-Fi or a USB cable. No account.",
    },
    category: "Webcam and remote",
    platform: "Windows and Android",
    // schema.org category, read by search engines only.
    appCategory: "UtilitiesApplication",
    tagline: "Join calls, move the mouse and change slides from your phone.",
    description:
      "PocketDeck connects your phone to your computer over Wi-Fi or a USB cable. Use its camera in video calls, move the mouse and type from the sofa, or change slides while you present. You need both downloads: one for the computer, one for the phone.",
    features: [
      "Webcam: front or back camera, in 720p or 1080p",
      "Touchpad: move, click, drag, scroll and type",
      "Remote: slides, music, volume and common keys",
      "Connects by scanning a code, or with a USB cable",
      "Your phone can only control the computer after you allow it there",
      "Everything goes straight from phone to computer, with no account",
    ],
    icon: "/products/pocketdeck/icon.webp",
    // The yellow key in the app icon.
    accentVar: "--project-pocketdeck",
    screenshots: [
      { src: "/products/pocketdeck/camera.webp", alt: "PocketDeck on the phone sending live video, with keys to switch camera, fill the picture, change quality and stop." },
      { src: "/products/pocketdeck/touchpad.webp", alt: "PocketDeck's touchpad, with a field to type in and left and right click keys." },
      { src: "/products/pocketdeck/remote.webp", alt: "PocketDeck's remote, with keys for slides, sound and video, and the keyboard." },
      { src: "/products/pocketdeck/windows.webp", alt: "PocketDeck on Windows showing the code to scan with the phone.", width: 1880, height: 1360 },
    ],
    requires: "Windows 10 or 11 (64-bit) and Android 7.0 or newer",
    release: {
      version: "2.0.0",
      date: "2026-12-28",
      downloads: [
        {
          platform: "Windows",
          size: "3.5 MB",
          file: "/products/pocketdeck/pocketdeck-2.0.0-setup.exe",
          steps: [
            "Download the file on your computer and open it.",
            "If Windows shows a warning, choose More info, then Run anyway. The app isn't signed with a paid certificate.",
            "Open PocketDeck. It shows a code for your phone to scan, and a button to use a USB cable instead.",
          ],
        },
        {
          platform: "Android",
          size: "0.3 MB",
          file: "/products/pocketdeck/pocketdeck-2.0.0.apk",
          steps: [
            "Download the file on your Android phone and open it.",
            "If Android asks, allow your browser to install apps, then tap Install.",
            "Open the app on the same Wi-Fi as your computer and scan the code.",
            "For calls, choose Phone Camera in your video app on the computer.",
            "To control the computer, tap Touchpad or Remote, then choose Allow on the computer.",
          ],
        },
      ],
      notes: [
        "Phone Webcam is now PocketDeck, with a new design. Install both files over the old ones and your phone stays paired",
        "New: use the phone as a touchpad, keyboard and remote",
        "New: connect with a USB cable instead of Wi-Fi",
      ],
    },
  },
  {
    slug: "dg-contact",
    name: "DG-Contact",
    heading: "QR contact card app for Android",
    seo: {
      title: "DG-Contact: QR Contact Card App for Android",
      description:
        "Free contact card app for Android. Share your personal and business details as QR codes, in the app or on your home screen. Scan other people's codes too. No account.",
    },
    category: "Contact cards",
    platform: "Android",
    // schema.org category, read by search engines only.
    appCategory: "BusinessApplication",
    tagline: "Your contact as a QR code, ready to scan.",
    description:
      "Enter your details once and DG-Contact turns them into a QR code that other phones can scan to save your contact. Keep up to three digital contacts, such as personal and business, and put a QR code on your home screen. Scan someone else's code and save them to your contacts, or send yours as a picture. If you want a paper card too, pick a design and print it. This is an early version.",
    features: [
      "Up to three digital contacts, each with its own QR code",
      "A home screen widget that shows your QR code",
      "Scan other people's codes, with the camera or from a picture, and save them to your contacts",
      "Share your contact as a picture or a contact file",
      "Phone and email labels such as Business, or your own",
      "16 social networks, plus any other link",
      "Optional printed cards in three designs, 10 on an A4 sheet or as a PDF",
      "No account, and your details stay on your phone",
      "English and French",
    ],
    icon: "/products/dg-contact/icon.webp",
    // The gold (dark theme) and navy (light theme) from the app icon.
    accentVar: "--project-dg-contact",
    screenshots: [
      { src: "/products/dg-contact/home.webp", alt: "A business contact in DG-Contact, with a photo, a name and a large QR code to scan." },
      { src: "/products/dg-contact/scanned.webp", alt: "A scanned contact in DG-Contact, with phone numbers, an email address, links and a Save to contacts button." },
      { src: "/products/dg-contact/share.webp", alt: "Sharing a contact from DG-Contact as a picture or as a contact file." },
      { src: "/products/dg-contact/labels.webp", alt: "Editing a contact in DG-Contact, with a phone number labelled Business and another labelled Reception." },
      { src: "/products/dg-contact/card.webp", alt: "DG-Contact's Print a card screen with three designs to pick from and the front and back of the card." },
    ],
    requires: "Android 7.0 or newer",
    release: {
      version: "0.11.0",
      date: "2026-12-28",
      size: "42 MB",
      file: "/products/dg-contact/dg-contact-0.11.0.apk",
      notes: [
        "Scan a contact's QR code with the camera or from a picture",
        "Save the people you scan to your contacts",
        "Share your contact as a picture or a contact file",
      ],
    },
  },
  {
    slug: "njangi-hub",
    name: "NjangiHub",
    heading: "Njangi and tontine app for savings groups",
    seo: {
      title: "NjangiHub: Njangi & Tontine App for Groups",
      description:
        "NjangiHub keeps the book for your njangi or tontine: who has paid, who still owes and whose turn is next. In English and French. Download the APK.",
    },
    category: "Savings groups",
    platform: "Android",
    // schema.org category, read by search engines only.
    appCategory: "FinanceApplication",
    tagline: "Keep the book for your njangi: who has paid, and whose turn is next.",
    description:
      "NjangiHub replaces the notebook a njangi treasurer keeps. Add your members, set the order of turns, and record each contribution as it comes in. Everyone in the group sees the same record. It keeps the book only: no money passes through the app.",
    features: [
      "A ring that shows who has paid this round and who receives the pot",
      "Order of turns set by hand or drawn by lots",
      "Part payments, late payments and fines",
      "Reminders, receipts and round summaries to send on WhatsApp",
      "Members don't need the app: the treasurer can add them by name",
      "A history where mistakes are corrected in the open, never erased",
      "English and French",
    ],
    icon: "/products/njangi-hub/icon.webp",
    // The marigold (dark theme) and cocoa (light theme) from the app.
    accentVar: "--project-njangi-hub",
    screenshots: [
      { src: "/products/njangi-hub/round-1.1.webp", alt: "NjangiHub's Round screen: a ring of six members, how much has been collected and who receives this round." },
      { src: "/products/njangi-hub/order-1.1.webp", alt: "NjangiHub's Order screen with six numbered members, the date each one receives and a Draw lots button." },
      { src: "/products/njangi-hub/history-1.1.webp", alt: "NjangiHub's History screen listing contributions, a fine and a pot handed over, grouped by round." },
    ],
    requires: "Android 7.0 or newer",
    release: {
      version: "1.1.1",
      date: "2026-12-28",
      size: "44 MB",
      file: "/products/njangi-hub/njangi-hub-1.1.1.apk",
      notes: [
        "First public release",
        "Sign in with your phone number, Google or an email address",
      ],
    },
  },
];

export const getProduct = (slug) => products.find((product) => product.slug === slug) || null;
