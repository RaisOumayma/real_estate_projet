import React from 'react';

const features = [
  'Vacant Now',
  'Fully Fitted',
  'Turnkey',
  'Bills Included',
  '2 Parking Spots',
  'Full Marina View',
  'Pantry',
  'Bathrooms',
  'Concierge',
  'Security'
];

const FeaturesList = () => (
  <ul className="grid grid-cols-2 gap-3 list-disc ml-5">
    {features.map((f, idx) => <li key={idx}>{f}</li>)}
  </ul>
);

export default FeaturesList;
