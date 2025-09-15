import React, { useState } from 'react';
import { postEvent, postRecommendations } from '../api';

export default function EventForm({ onRecommendations }) {
  const [form, setForm] = useState({
    userName: '',
    email: '',
    budget: 100000,
    guests: 100,
    eventType: 'Engagement',
    location: '',
    date: '',
    preferences: []
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const togglePref = (p) => {
    setForm((prev) => {
      const has = prev.preferences.includes(p);
      return {
        ...prev,
        preferences: has
          ? prev.preferences.filter((x) => x !== p)
          : [...prev.preferences, p]
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    try {
      await postEvent(form);
      const recRes = await postRecommendations(form);
      onRecommendations(recRes.data);
      setMsg({ type: 'success', text: 'Recommendations generated successfully!' });
    } catch (err) {
      console.error(err);
      setMsg({ type: 'error', text: 'Something went wrong. Try again!' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Row 1: Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Your Name</label>
          <input
            type="text"
            value={form.userName}
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
            required
          />
        </div>
      </div>

      {/* Row 2: Budget + Guests + Event Type */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Budget (INR)</label>
          <input
            type="number"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Guests</label>
          <input
            type="number"
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Event Type</label>
          <select
            value={form.eventType}
            onChange={(e) => setForm({ ...form, eventType: e.target.value })}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          >
            <option>Engagement</option>
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Corporate</option>
            <option>Anniversary</option>
          </select>
        </div>
      </div>

      {/* Row 3: Location + Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Location (City)</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Jaipur"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Event Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Preferences */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Preferences</label>
        <div className="flex flex-wrap gap-2">
          {['veg','non-veg','outdoor','indoor','traditional','modern'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => togglePref(p)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                form.preferences.includes(p)
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => setForm({
            userName: '', email: '', budget: 100000, guests: 100, eventType: 'Engagement',
            location: '', date: '', preferences: []
          })}
          className="px-6 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
        >
          {loading ? 'Planning…' : 'Get Recommendations'}
        </button>
      </div>

      {/* Status message */}
      {msg && (
        <div
          className={`mt-4 text-sm px-4 py-2 rounded-lg ${
            msg.type === 'success'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {msg.text}
        </div>
      )}
    </form>
  );
}
