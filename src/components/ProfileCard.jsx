// Ye component sirf dikhata hai. API ka koi kaam isme nahi.
// user -> GitHub se aaya hua poora user object
function ProfileCard({ user }) {
  // Teen stats ek array mein, taake .map() se likh sakein. Har item: [label, value]
  const stats = [
    ["Repos", user.public_repos],
    ["Followers", user.followers],
    ["Following", user.following],
  ];

  // created_at ek date string hoti hai ("2011-09-03T..."). Us se sirf saal nikala.
  const joinedYear = new Date(user.created_at).getFullYear();

  return (
    <div className="bg-gray-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
      {/* Profile photo: GitHub ne image ka link avatar_url mein diya hai */}
      <img
        src={user.avatar_url}
        alt={user.login}
        className="w-28 h-28 rounded-full border-4 border-orange-400"
      />

      <div className="flex-1 text-center sm:text-left">
        {/* user.name || user.login:
            Kai users ne naam nahi likha hota (null). Aisi surat mein username dikhao. */}
        <h2 className="text-2xl font-bold text-white">
          {user.name || user.login}
        </h2>
        <p className="text-orange-400">@{user.login}</p>

        {/* Conditional rendering (&&): bio, location, company har kisi ki nahi hoti.
            Hoti hai tabhi dikhao, warna khali jagah na bane. */}
        {user.bio && <p className="text-gray-300 mt-3">{user.bio}</p>}

        <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-1 mt-3 text-sm text-gray-400">
          {user.location && <span>📍 {user.location}</span>}
          {user.company && <span>🏢 {user.company}</span>}
          <span>📅 Joined {joinedYear}</span>
        </div>

        {/* Stats boxes. [label, value] array destructuring (Week 4 mein dekha tha) */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          {stats.map(([label, value]) => (
            <div key={label} className="bg-gray-900 rounded-xl py-3 text-center">
              <p className="text-xl font-bold text-white">
                {value.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          ))}
        </div>

        {/* target="_blank": naye tab mein khule.
            rel="noreferrer": naye tab ke liye security ki achi aadat. */}
        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
        >
          View on GitHub ↗
        </a>
      </div>
    </div>
  );
}

export default ProfileCard;