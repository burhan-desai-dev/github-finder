import { useState } from "react";

// Quick suggestion buttons: click karte hi search ho jayega.
// Component ke BAHAR hai kyunke ye kabhi badalti nahi.
const suggestions = ["torvalds", "gaearon", "sindresorhus", "octocat"];

// onSearch -> parent (App) ka function. Search hone par username upar bhejta hai.
// loading  -> true ho to Search button band (disabled) ho jata hai.
function SearchBar({ onSearch, loading }) {
  // text: input mein jo abhi likha ja raha hai.
  // Ye state yahin rakhi hai, App mein nahi, taake har letter par API call na chale.
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // page reload na ho

    // Khali ya sirf spaces ho to kuch mat karo
    if (text.trim() === "") return;

    // Parent ko username bhej do. Asal search yahan se shuru hota hai.
    onSearch(text.trim());
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        {/* Controlled input (Week 2 jaisa): value state se, onChange se update */}
        <input
          type="text"
          placeholder="Enter a GitHub username..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        {/* disabled={loading}: data aa raha ho to dobara click na ho sake.
            disabled: se start hone wali classes tab lagti hain jab button disabled ho */}
        <button
          type="submit"
          disabled={loading}
          className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-5 rounded-lg transition-colors"
        >
          Search
        </button>
      </form>

      {/* Suggestion buttons */}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-gray-500">Try:</span>
        {suggestions.map((name) => (
          // Arrow function isliye ke click par hi chale, page load par nahi
          <button
            key={name}
            onClick={() => onSearch(name)}
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full transition-colors"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;