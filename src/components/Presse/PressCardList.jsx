import React from 'react';
import PressCard from './PressCard';

const presses = [
  {
    id: '1',
    title: 'STARTUP RAISES $5M IN SEED FUNDING',
    details: 'The tech startup secured significant investment to expand its AI-powered platform.',
    url: 'https://example.com/startup-raises-5m'
  }
];

const PressCardList = () => {
  const press = presses[0];

  return (
    <div className="w-full flex justify-start">
      <div className="w-full max-w-[450px]">
        <PressCard press={press} />
      </div>
    </div>
  );
};

export default PressCardList;
