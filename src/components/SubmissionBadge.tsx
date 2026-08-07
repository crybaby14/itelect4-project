import type { Submission } from "../types";

interface SubmissionBadgeProps {
  submission: Submission;
}

function SubmissionBadge({ submission }: SubmissionBadgeProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">
        Submission
      </h2>

      <div className="space-y-2">
        <p>
          <span className="font-semibold">ID:</span>{" "}
          {submission.id}
        </p>

        <p>
          <span className="font-semibold">User ID:</span>{" "}
          {submission.userId}
        </p>

        <p>
          <span className="font-semibold">Course ID:</span>{" "}
          {submission.courseId}
        </p>

        <p>
          <span className="font-semibold">Date:</span>{" "}
          {submission.submittedAt.toDateString()}
        </p>
      </div>
    </div>
  );
}

export default SubmissionBadge;