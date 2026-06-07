import { useState } from "react";

export default function Post({ user }) {
  const [likes, setLikes] = useState(0);

  return (
    <div className="post">
      <h3>{user.name}</h3>

      <img
        src={`https://picsum.photos/400/250?random=${user.id}`}
        alt="Post"
      />

      <br />

      <button onClick={() => setLikes(likes + 1)}>
        ❤️ Like ({likes})
      </button>
    </div>
  );
}


