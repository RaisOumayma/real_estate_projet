import React from 'react';
import FeaturesList from './FeaturesList';
import Gallery from './Gallery';

const PropertyDetail = () => (
  <section className="max-w-4xl mx-auto p-6 space-y-8">
    <header>
      <h1 className="text-4xl font-semibold">Luxury Waterfront Office</h1>
      <p className="text-gray-600 mt-2">Extreme Waterfront Offices · Dubai Marina · Dubai</p>
    </header>

    <Gallery />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Description */}
      <div className="space-y-4">
        <p>Brown & Ferguson are proud to present this immaculate office space located in the boutique and private Extreme Waterfront Offices for long-term tenancy. A turnkey, fully furnished office spanning 1,380 sqft (≈128 m²) with private pantry and bathrooms; AC & DEWA inclusive.</p>
        <div className="border rounded-lg p-4 bg-gray-50">
          <h3 className="text-xl font-semibold">Lease Price</h3>
          <p className="text-2xl mt-2">AED Enquire / USD Enquire</p>
        </div>
      </div>
      {/* Features */}
      <div>
        <h2 className="text-2xl font-medium mb-4">Features</h2>
        <FeaturesList />
      </div>
    </div>
  </section>
);

export default PropertyDetail;
