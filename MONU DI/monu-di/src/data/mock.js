import imageConfig from "../config/imageConfig";
import contentConfig from "../config/contentConfig";

export const profile = {
  name: contentConfig.profile.name,
  fullName: contentConfig.profile.fullName,
  age: contentConfig.profile.age,
  avatar: imageConfig.profile.avatar,
};

export const heroImages = imageConfig.heroImages;
export const posters = imageConfig.posters;

export const show = {
  id: "srishti-the-series",
  title: "Srishti: The Series",
  logoText: contentConfig.heroBanner.title,
  tagline: contentConfig.heroBanner.tagline,
  description: contentConfig.heroBanner.description,
  match: contentConfig.heroBanner.matchPercentage,
  year: contentConfig.heroBanner.year,
  maturity: contentConfig.heroBanner.maturityRating,
  seasons: contentConfig.heroBanner.seasons,
  genres: contentConfig.heroBanner.genres,
  cast: contentConfig.heroBanner.cast,
};

export const seasons = [
  {
    number: 1,
    title: "The Origin Story",
    subtitle: "1998-2010 - Childhood",
    color: "#e50914",
    episodes: [
      {
        id: "s1e1",
        number: 1,
        title: "Welcome to Earth, Srishti",
        duration: "48m",
        year: 1998,
        thumb: 0,
        synopsis:
          "A star is born. Cheeks pinched, photos taken, and the family group chat begins its screenshot era.",
      },
      {
        id: "s1e2",
        number: 2,
        title: "The Great Crayon Massacre",
        duration: "36m",
        year: 2002,
        thumb: 2,
        synopsis:
          "Every wall becomes a canvas. Every canvas becomes a scandal. The white sofa never fully recovers.",
      },
      {
        id: "s1e3",
        number: 3,
        title: "First Day of School",
        duration: "42m",
        year: 2004,
        thumb: 4,
        synopsis:
          "Braids tight, backpack huge, confidence louder than the bell. A tiny queen enters the classroom.",
      },
      {
        id: "s1e4",
        number: 4,
        title: "The Sibling Wars",
        duration: "51m",
        year: 2007,
        thumb: 3,
        synopsis:
          "Alliances form. Toys are stolen. Peace treaties last exactly four minutes. Mom is done.",
      },
    ],
  },
  {
    number: 2,
    title: "The Teenage Chronicles",
    subtitle: "2011-2015 - Teenage Years",
    color: "#f5a623",
    episodes: [
      {
        id: "s2e1",
        number: 1,
        title: "Braces and Bollywood",
        duration: "45m",
        year: 2011,
        thumb: 5,
        synopsis:
          "The metal-mouth era begins, every song gets a lip-sync, and nothing can stop this rising star.",
      },
      {
        id: "s2e2",
        number: 2,
        title: "The Diary Years",
        duration: "39m",
        year: 2012,
        thumb: 6,
        synopsis:
          "Locked, glittery, and guarded like national treasure. Some secrets deserve dramatic lighting.",
      },
      {
        id: "s2e3",
        number: 3,
        title: "Prom Night Panic",
        duration: "52m",
        year: 2014,
        thumb: 7,
        synopsis:
          "Dress ordered, makeup attempted, hair negotiated. She walks in and the room forgets how to breathe.",
      },
      {
        id: "s2e4",
        number: 4,
        title: "Board Exams: The Reckoning",
        duration: "58m",
        year: 2015,
        thumb: 10,
        synopsis:
          "Coffee replaces sleep. Chai replaces coffee. She emerges victorious and slightly caffeinated.",
      },
    ],
  },
  {
    number: 3,
    title: "College and Adventures",
    subtitle: "2016-2020 - The Wild Years",
    color: "#7ed321",
    episodes: [
      {
        id: "s3e1",
        number: 1,
        title: "Hostel Life Begins",
        duration: "49m",
        year: 2016,
        thumb: 8,
        synopsis:
          "Two-minute noodles become a food group. Best friends for life are made in forty-eight hours.",
      },
      {
        id: "s3e2",
        number: 2,
        title: "The Roadtrip Nobody Told Mom About",
        duration: "63m",
        year: 2017,
        thumb: 4,
        synopsis:
          "Six friends, one car, questionable snacks, and a playlist that shaped an entire era.",
      },
      {
        id: "s3e3",
        number: 3,
        title: "Fest Season",
        duration: "46m",
        year: 2018,
        thumb: 10,
        synopsis:
          "She danced, she won, she lost her voice by Sunday. Legendary status: unlocked.",
      },
      {
        id: "s3e4",
        number: 4,
        title: "Graduation Day",
        duration: "55m",
        year: 2020,
        thumb: 3,
        synopsis:
          "Cap thrown. Tears streamed. Family beamed. The world received a Srishti-shaped upgrade.",
      },
    ],
  },
  {
    number: 4,
    title: "The Boss Era",
    subtitle: "2021-Present - Twenty-Seven",
    color: "#e50914",
    episodes: [
      {
        id: "s4e1",
        number: 1,
        title: "First Real Paycheck",
        duration: "41m",
        year: 2021,
        thumb: 11,
        synopsis:
          "Food bills increase, financial responsibility negotiates terms, and she calls it balance.",
      },
      {
        id: "s4e2",
        number: 2,
        title: "Solo Trip Diaries",
        duration: "57m",
        year: 2022,
        thumb: 5,
        synopsis:
          "Mountains climbed and sunsets chased. One boarding pass at a time, she becomes the story.",
      },
      {
        id: "s4e3",
        number: 3,
        title: "The Glow-Up Continues",
        duration: "44m",
        year: 2024,
        thumb: 7,
        synopsis:
          "Skincare routine: elite. Career game: elite. Comebacks: elite. She is leveling up.",
      },
      {
        id: "s4e4",
        number: 4,
        title: "Happy 27th, Srishti",
        duration: "Forever",
        year: 2026,
        thumb: 2,
        synopsis:
          "Finale? Never. This is the mid-season cliffhanger of the greatest show in the house.",
      },
    ],
  },
];

export const allEpisodes = seasons.flatMap((season) =>
  season.episodes.map((episode) => ({
    ...episode,
    seasonNumber: season.number,
    seasonTitle: season.title,
    seasonColor: season.color,
  })),
);

export const rows = [
  {
    title: contentConfig.rowTitles.trending,
    items: [0, 2, 4, 5, 7, 8, 10, 11],
  },
  {
    title: "Because You're Srishti",
    items: [3, 5, 6, 9, 1, 4, 8],
  },
  {
    title: "Continue Watching for Srishti",
    items: [11, 0, 7, 2, 10],
  },
  {
    title: contentConfig.rowTitles.comedy,
    items: [8, 6, 3, 5, 9, 11],
  },
  {
    title: "Birthday Picks",
    items: [2, 3, 10, 6, 8, 11, 0],
  },
];
