// Ek repository ka chhota card. Poora card ek link hai, click karne par GitHub par khulta hai.
// repo -> ek repository ka object
function RepoCard({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="block bg-gray-800 hover:bg-gray-700 rounded-xl p-4 border border-gray-700 hover:border-orange-400 transition-colors"
    >
      {/* truncate: naam lamba ho to ... laga kar ek line mein kaat do */}
      <h3 className="font-semibold text-orange-400 truncate">{repo.name}</h3>

      {/* Bohot si repos ka description null hota hai, isliye || se default text.
          line-clamp-2: do lines se zyada ho to kaat do. */}
      <p className="text-sm text-gray-400 mt-1 line-clamp-2 min-h-10">
        {repo.description || "No description provided"}
      </p>

      <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
        {/* language bhi null ho sakti hai, isliye && */}
        {repo.language && <span>🔵 {repo.language}</span>}
        <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
        <span>🍴 {repo.forks_count.toLocaleString()}</span>
      </div>
    </a>
  );
}

export default RepoCard;