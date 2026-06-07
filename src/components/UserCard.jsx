import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function UserCard({ user }) {
  const { following, followUser } =
    useContext(AppContext);

  const isFollowing =
    following.includes(user.id);

  return (
    <div className="user-card">
      <div className="user-info">
        <img
          src={`https://i.pravatar.cc/100?img=${user.id}`}
          alt={user.name}
          className="user-avatar"
        />

        <div>
          <h4>{user.name}</h4>
          <p>@{user.username}</p>
        </div>
      </div>

      <button
        className={
          isFollowing
            ? "following-btn"
            : "follow-btn"
        }
        onClick={() => followUser(user.id)}
      >
        {isFollowing
          ? "Following"
          : "Follow"}
      </button>
    </div>
  );
}