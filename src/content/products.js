/**
 * The apps on /products.
 *
 * To publish an update, publish a GitHub release in the app's repo with the APK
 * attached under the same file name (`apkName`). The page reads the version,
 * date, size and "What's new" from the latest release, so nothing changes here.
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
      "Visualizer, equalizer and crossfade",
      "Playlists, search, sleep timer and background playback",
      "Backups you can export and bring to a new phone",
    ],
    icon: "/products/zivybb/icon.webp",
    // Lifted from the violet in the app icon.
    accentVar: "--project-zivybb",
    screenshots: [
      { src: "/products/zivybb/now-playing.webp", alt: "Zivybb's Now Playing screen with playback controls and a visualizer." },
      { src: "/products/zivybb/library.webp", alt: "Zivybb's song library with search, tabs and a mini player." },
      { src: "/products/zivybb/rhythm.webp", alt: "Zivybb's rhythm mode with tiles falling in four lanes." },
    ],
    repo: "MbahLesky/Zivybb-Music-Player",
    apkName: "zivybb.apk",
    requires: "Android 7.0 or newer",
  },
];
