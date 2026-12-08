// useEffect: is hafte ka naya hook. API call jaise "side effects" ke liye.
import { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import RepoCard from "./components/RepoCard";

function App() {
  // ---------- STATES ----------

  // username: asal mein jis ko search kiya gaya. Ye badalta hai to useEffect chalta hai.
  // Shuru mein "torvalds", taake app khulte hi kuch dikhe.
  const [username, setUsername] = useState("torvalds");

  // API se aane wala data
  const [user, setUser] = useState(null); // ek user ka object (shuru mein kuch nahi)
  const [repos, setRepos] = useState([]); // repos ki list

  // Request ke 3 halat: loading, error, aur success (jab dono false/khali hon)
  const [loading, setLoading] = useState(true); // shuru mein true: app khulte hi fetch hota hai
  const [error, setError] = useState("");       // khali string = koi error nahi

  // ---------- useEffect: API CALL ----------
  // Ye tab chalta hai: (1) jab component pehli baar screen par aaye,
  // (2) jab bhi neeche [username] badle.
  useEffect(() => {
    // AbortController: chalti hui request ko cancel karne ka remote control
    const controller = new AbortController();

    // useEffect ka callback seedha async nahi ho sakta, is liye andar alag async function
    async function fetchProfile() {
      setLoading(true); // spinner dikhao
      setError("");     // purana error saaf karo

      try {
        // encodeURIComponent: username mein ajeeb characters ho to URL ko safe rakhta hai
        const name = encodeURIComponent(username);

        // Promise.all: dono requests EK SAATH bhejo, dono ke aane ka intezar karo.
        // { signal: controller.signal } se request ko controller se jod diya.
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${name}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${name}/repos?sort=updated&per_page=6`,
            { signal: controller.signal }
          ),
        ]);

        // fetch 404/403 par fail NAHI hota, isliye status khud check karte hain.
        // throw new Error(...) seedha neeche catch mein pohoncha deta hai.
        if (userRes.status === 404) {
          throw new Error(`No GitHub user found with the name "${username}"`);
        }
        if (userRes.status === 403) {
          throw new Error(
            "Too many requests. GitHub allows 60 per hour, please try again later."
          );
        }
        if (!userRes.ok || !reposRes.ok) {
          throw new Error("Something went wrong. Please try again.");
        }

        // .json(): response ko JavaScript object mein badalna (ye bhi await mangta hai)
        const userData = await userRes.json();
        const reposData = await reposRes.json();

        // Data state mein daal diya, ab React screen khud update karega
        setUser(userData);
        setRepos(reposData);
        setLoading(false);
      } catch (err) {
        // Cleanup ne request cancel ki to ye asal error nahi, ignore karo.
        // IMPORTANT: yahan return karte hain, loading false NAHI karte, kyunke
        // naye search ki request abhi chal rahi hai.
        if (err.name === "AbortError") return;

        setUser(null);
        setRepos([]);

        // fetch internet na hone par TypeError phenkta hai
        setError(
          err instanceof TypeError
            ? "Network problem. Please check your internet connection."
            : err.message
        );
        setLoading(false);
      }
    }

    fetchProfile(); // function chala diya

    // CLEANUP: agle useEffect se pehle (ya component hatne par) ye chalta hai.
    // Purani request cancel, taake purana jawab naye result ko overwrite na kare.
    return () => controller.abort();
  }, [username]); // dependency array: username badle to dobara chalao

  // ---------- UI ----------
  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white mb-2">
            🔎 GitHub Profile Finder
          </h1>
          <p className="text-gray-400">
            Search any developer and explore their latest work
          </p>
        </div>

        {/* onSearch={setUsername}: SearchBar jab username bheje to seedha state badal jaye */}
        <SearchBar onSearch={setUsername} loading={loading} />

        {/* HALAT 1: LOADING. animate-spin se gol chakkar ghoomta hai */}
        {loading && (
          <div className="flex flex-col items-center py-16 text-gray-400">
            <div className="w-10 h-10 border-4 border-gray-700 border-t-orange-400 rounded-full animate-spin"></div>
            <p className="mt-4 text-sm">Loading profile...</p>
          </div>
        )}

        {/* HALAT 2: ERROR. Loading khatam ho aur error ho tab */}
        {!loading && error && (
          <div className="text-center bg-gray-800 border border-red-500/40 rounded-2xl p-8">
            <p className="text-5xl mb-3">😕</p>
            <p className="text-red-400 font-medium">{error}</p>
          </div>
        )}

        {/* HALAT 3: SUCCESS. Loading nahi, error nahi, aur user mojood ho.
            <> </> ko Fragment kehte hain: kai cheezein ek saath bina extra div ke. */}
        {!loading && !error && user && (
          <>
            <ProfileCard user={user} />

            <div>
              <h2 className="text-xl font-bold text-white mb-3">
                Latest Repositories
              </h2>

              {/* Empty state: kuch users ki koi public repo nahi hoti */}
              {repos.length === 0 ? (
                <p className="text-gray-500">
                  This user has no public repositories yet.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {repos.map((repo) => (
                    <RepoCard key={repo.id} repo={repo} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;