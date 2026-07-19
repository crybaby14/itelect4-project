import type { User } from "../types";

interface UserCardProps {
  user: User;
  onSelect: (user: User) => void;
}

function UserCard({ user, onSelect }: UserCardProps) {
  const handleClick = () => {
    onSelect(user);
  };

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>Score: {user.score}</p>

      <button onClick={handleClick}>Select User</button>
    </div>
  );
}

export default UserCard;