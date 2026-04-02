"use client";

import { useState } from "react";

export default function RaceTrainingPage() {
  const [form, setForm] = useState({
    raceDistance: "Half Marathon (13.1 miles / 21.1 km)",
    currentFitness: "Recreational runner, running 2-3x per week",
    goalTime: "",
    weeksToTrain: "12 weeks",
    currentPace: "",
    raceDate: "",
    additionalNotes: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-rose-400 text-sm font-medium">🏃‍♂️⏱️ AI x Sports & Fitness</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            <span className="text-white">Race Training Plan &amp; </span>
            <span className="text-rose-400">Pace Calculator</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate a personalized, phase-based running training plan for any race distance.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 md:p-8 mb-8 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Race Distance</label>
              <select name="raceDistance" value={form.raceDistance} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 transition-colors">
                <option>5K (3.1 miles / 5 km)</option>
                <option>10K (6.2 miles / 10 km)</option>
                <option>Half Marathon (13.1 miles / 21.1 km)</option>
                <option>Marathon (26.2 miles / 42.2 km)</option>
                <option>50K Ultra Marathon</option>
                <option>50-Mile Ultra</option>
                <option>100K Ultra</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Current Fitness Level</label>
              <select name="currentFitness" value={form.currentFitness} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 transition-colors">
                <option>New runner (just starting)</option>
                <option>Recreational runner, running 1-2x per week</option>
                <option>Recreational runner, running 2-3x per week</option>
                <option>Regular runner, 3-4x per week</option>
                <option>Experienced runner, 4-5x per week</option>
                <option>Competitive runner, 5-6x per week</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Goal Race Time</label>
              <input name="goalTime" value={form.goalTime} onChange={handleChange}
                placeholder="e.g. Sub 20 min (5K), Sub 1:45 (half marathon)..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Weeks to Train</label>
              <select name="weeksToTrain" value={form.weeksToTrain} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 transition-colors">
                <option>8 weeks</option>
                <option>10 weeks</option>
                <option>12 weeks</option>
                <option>14 weeks</option>
                <option>16 weeks</option>
                <option>18 weeks</option>
                <option>20+ weeks</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Current Average Pace (per mile)</label>
              <input name="currentPace" value={form.currentPace} onChange={handleChange}
                placeholder="e.g. 8:00/mi, 5:30/km..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Race Date</label>
              <input type="date" name="raceDate" value={form.raceDate} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 transition-colors" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Additional Notes</label>
            <textarea name="additionalNotes" value={form.additionalNotes} onChange={handleChange} rows={3}
              placeholder="Previous race times, injuries, terrain (trail/road), weather, time constraints..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 transition-colors resize-none" />
          </div>

          <button type="submit" disabled={loading}
            className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200 ${loading ? "bg-rose-800/50 cursor-not-allowed" : "bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40"}`}>
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating your training plan...
              </span>
            ) : "🏃‍♂️ Generate My Race Training Plan"}
          </button>

          {error && (
            <div className="bg-red-900/30 border border-red-500/40 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>
          )}
        </form>

        {result && (
          <div className="bg-gray-900/80 border border-rose-500/30 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-2 w-2 rounded-full bg-rose-400 animate-pulse" />
              <span className="text-rose-300 text-sm font-medium">Your Personalized Race Training Plan</span>
            </div>
            <pre className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed font-sans">{result}</pre>
          </div>
        )}

        <div className="text-center mt-8 text-gray-600 text-xs">
          Powered by DeepSeek AI · Always consult a physician before beginning a new training program
        </div>
      </div>
    </main>
  );
}
