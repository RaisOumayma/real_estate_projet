import React from 'react'
import PodcastCard from './PodcastCard'
const podcasts= [
    {
      "id": "1",
      "episode": "Episode 1",
      "title": "Getting Started with Mindfulness",
      "video": "https://www.youtube.com/watch?v=example1"
    },
    {
      "id": "2",
      "episode": "Episode 2",
      "title": "Tech Trends in 2025",
      "video": "https://www.youtube.com/watch?v=example2"
    },
    {
      "id": "3",
      "episode": "Episode 3",
      "title": "Mastering Remote Work",
      "video": "https://www.youtube.com/watch?v=example3"
    },
    // {
    //   "id": "4",
    //   "episode": "Episode 4",
    //   "title": "The Future of Health",
    //   "video": "https://www.youtube.com/watch?v=example4"
    // },
    // {
    //   "id": "5",
    //   "episode": "Episode 5",
    //   "title": "Creative Thinking for Innovation",
    //   "video": "https://www.youtube.com/watch?v=example5"
    // }
  ]


const PodcastCardList = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {podcasts.map((podcast, index) => (
        <PodcastCard key={podcast.id || index} podcast={podcast} index={index} />
      ))}
    </div>
  );
};

export default PodcastCardList
