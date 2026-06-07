export default function Story({ user }) {
  return (
    <div className="story">
      <div className="story-ring">
        <img
          src={`https://i.pravatar.cc/80?img=${user.id}`}
          alt={user.name}
        />
      </div>

      <p>{user.username}</p>
    </div>
  );
}