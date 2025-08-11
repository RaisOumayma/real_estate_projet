import React from "react";
import PodcastCardTwo from "./PodcastCardTwo";

const podcastEpisodes = [
  {
    id: 1,
    image: "/ep1.jpg",
    title: "FROM TRANSACTIONS TO RELATIONSHIPS: THE KEY TO LASTING SUCCESS IN REAL ESTATE",
    date: "October 1st, 2024",
    description:
      "In Episode 3 of the Brown & Ferguson Podcast, we're joined by special guest Ainsley Dunscombe to discuss a crucial a...",
    episode: "E03",
  },
  {
    id: 2,
    image: "/ep2.jpg",
    title: "BUILDING TRUST IN PROPERTY DEALS: STRATEGIES THAT WORK",
    date: "September 20th, 2024",
    description:
      "Episode 2 explores proven strategies for building trust and long-term partnerships in real estate...",
    episode: "E02",
  },
  {
    id: 3,
    image: "/ep3.jpg",
    title: "REAL ESTATE MINDSET SHIFT: GOING BEYOND THE SALE",
    date: "September 5th, 2024",
    description:
      "In Episode 1, we discuss the mindset shift every real estate professional needs to achieve sustainable success...",
    episode: "E01",
  },
];

const PodcastCardListTwo = () => {
  return (
    <div className="flex flex-col gap-6">
      {podcastEpisodes.map((episode) => (
        <PodcastCardTwo key={episode.id} podcastEpisode={episode} />
      ))}
    </div>
  );
};

export default PodcastCardListTwo;
