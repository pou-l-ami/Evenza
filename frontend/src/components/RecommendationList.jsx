import React from 'react';

export default function RecommendationList({ data, onBack }) {
  const { venues = [], vendors = [], decor = [], foodItems = [] } = data;

  const Section = ({ title, count, children }) => (
    <div className="bg-white rounded-xl shadow-md p-5 mb-6">
      <h5 className="text-lg font-semibold text-purple-700 mb-4">
        {title} <span className="text-gray-500 text-sm">({count})</span>
      </h5>
      <div className="space-y-3">{children}</div>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Recommendations</h3>
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
        >
          Back
        </button>
      </div>

      {/* Venues */}
      <Section title="Venues" count={venues.length}>
        {venues.map((v) => (
          <div
            key={v._id}
            className="p-3 rounded-lg border border-gray-200 hover:shadow-sm transition"
          >
            <p className="font-semibold text-gray-800">{v.name}</p>
            <p className="text-sm text-gray-500">
              {v.city} • Capacity: {v.capacity} • Cost: ₹{v.cost}
            </p>
          </div>
        ))}
        {venues.length === 0 && (
          <p className="text-gray-500 text-sm">No venues found.</p>
        )}
      </Section>

      {/* Vendors */}
      <Section title="Vendors" count={vendors.length}>
        {vendors.map((v) => (
          <div
            key={v._id}
            className="p-3 rounded-lg border border-gray-200 hover:shadow-sm transition"
          >
            <p className="font-semibold text-gray-800">{v.name}</p>
            <p className="text-sm text-gray-500">
              {v.service} • {v.city} • Rating: {v.rating || "N/A"}
            </p>
          </div>
        ))}
        {vendors.length === 0 && (
          <p className="text-gray-500 text-sm">No vendors found.</p>
        )}
      </Section>

      {/* Decor */}
      <Section title="Decor" count={decor.length}>
        {decor.map((p) => (
          <div
            key={p._id}
            className="p-3 rounded-lg border border-gray-200 hover:shadow-sm transition"
          >
            <p className="font-semibold text-gray-800">{p.name}</p>
            <p className="text-sm text-gray-500">₹{p.price}</p>
          </div>
        ))}
        {decor.length === 0 && (
          <p className="text-gray-500 text-sm">No decor items found.</p>
        )}
      </Section>

      {/* Food */}
      <Section title="Food Items" count={foodItems.length}>
        {foodItems.map((p) => (
          <div
            key={p._id}
            className="p-3 rounded-lg border border-gray-200 hover:shadow-sm transition"
          >
            <p className="font-semibold text-gray-800">{p.name}</p>
            <p className="text-sm text-gray-500">₹{p.price}</p>
          </div>
        ))}
        {foodItems.length === 0 && (
          <p className="text-gray-500 text-sm">No food items found.</p>
        )}
      </Section>
    </div>
  );
}
