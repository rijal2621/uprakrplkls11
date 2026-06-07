import { useEffect, useState, useRef } from "react";
import Post from "../components/Post";
import Story from "../components/Story";
import UserCard from "../components/UserCard";
export default function Home() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  
  const searchRef = useRef();
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);
     
    const filteredUsers= users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase())
);

  return (
  <div
  className={darkMode ? "dark-mode" : "light-mode"}
>
    <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    borderBottom: "1px solid #504c4c",
  }}
>
  <h1 className="title">Pliigram</h1>

 <div className="search-box">
  <span>🔍</span>

  <input
    ref={searchRef}
    type="text"
    placeholder="Cari user..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  {search && (
    <button
      className="clear-btn"
      onClick={() => setSearch("")}
    >
      ✖
    </button>
  )}
</div>
</div>
   
   <button
  className="theme-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? "☀️ Light" : "🌙 Dark"}
</button>


<h2 className="section-title">Instastory</h2>

    <div style={{ display: "flex", gap: "10px", overflowX: "auto" }}>
      {users.map((user) => (
        <Story key={user.id} user={user} />
      ))}
    </div>
       
      <h2 className="section-title">Suggested User</h2>

{filteredUsers.map((user) => (
  <UserCard
    key={user.id}
    user={user}
  />
))}

    <h2>Posts</h2>

    {filteredUsers.map((user) => (
      <Post
        key={user.id}
        user={user}
      />
    ))}
  </div>
);
}