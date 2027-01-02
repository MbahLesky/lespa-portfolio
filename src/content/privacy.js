/**
 * Privacy policies, by product slug. App stores link to these pages, so a
 * policy must match what the app does: change both together.
 * The contact line at the top of the page comes from copy.js.
 */
const policies = {
  quoteify: {
    updated: "2027-01-02",
    sections: [
      [
        "What stays on your phone",
        "Your name, quotes, tags, photos, styles and settings are stored on your phone. Quoteify has no account, no ads and no analytics, and we never receive this data. If Android backup is on, Android may save a copy to your own Google account.",
      ],
      [
        "What goes over the internet",
        "When you use Discover, the app asks ZenQuotes (zenquotes.io) for quotes. When you search for a background photo, your search words go to Openverse (openverse.org), and the photo you choose is downloaded from the site that hosts it. Like any website, these services receive your IP address. We send them nothing else about you. Their own privacy policies apply.",
      ],
      [
        "Photos you pick",
        "The app only receives the photos you choose. They are copied to the app's storage on your phone and are not uploaded.",
      ],
      [
        "Files and sharing",
        "Backups, CSV files and images leave the app only when you save or share them, to the place you choose.",
      ],
      ["Notifications", "The daily quote is scheduled on your phone. You can turn it off in Settings."],
      [
        "Deleting your data",
        "Delete quotes in the app, or uninstall Quoteify to remove everything it stored on the phone. Backups and images you saved elsewhere stay until you delete them, and so does a copy in your Google account.",
      ],
      ["Children", "Quoteify does not knowingly collect personal data from anyone, including children."],
      ["Changes", "Updates to this policy appear on this page with a new date."],
    ],
  },
};

export const getPolicy = (slug) => policies[slug];
export const policySlugs = Object.keys(policies);
