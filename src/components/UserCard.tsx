import type { User } from "../types";

interface UserCardProps {
  user: User;
  onSelect: (user: User) => void;
  compact?: boolean;
}

function UserCard({
  user,
  onSelect,
  compact = false,
}: UserCardProps) {
  return (
    <div
      className={`
        bg-white
        dark:bg-gray-800
        rounded-xl
        shadow-lg
        p-6
        transition
        hover:shadow-2xl
        ${
          compact
            ? "max-w-xs"
            : "w-full"
        }
      `}
    >
      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        {user.name}
      </h2>

      <div className="space-y-2">
        <p>
          <span className="font-semibold">Email:</span>{" "}
          {user.email}
        </p>

        <p>
          <span className="font-semibold">Role:</span>{" "}
          {user.role}
        </p>

        <p>
          <span className="font-semibold">Score:</span>{" "}
          {user.score}
        </p>
      </div>

      <button
        onClick={() => onSelect(user)}
        className="
          mt-6
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          py-2
          rounded-lg
          transition
        "
      >
        Select User
      </button>
    </div>
  );
}

export default UserCard;