export type EarlierProject = {
  name: string;
  url?: string;
  tagline: string;
};

export const earlierProjects: EarlierProject[] = [
  {
    name: "Punks Provenance",
    url: "https://punks.junkdrawer.wtf/",
    tagline: "See the provenance of your Punks and the stories they tell.",
  },
  {
    name: "PunkVerse",
    url: "https://punkverse.junkdrawer.wtf/",
    tagline: "A social network for Punks — connect across the punkverse.",
  },
  {
    name: "Pluvv",
    tagline:
      "End-to-end-encrypted, Discord-style messenger in Elixir and Phoenix LiveView. Built as a demo, since retired.",
  },
];
