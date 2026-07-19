import type { Submission } from "../types";

interface SubmissionBadgeProps {
  submission: Submission;
}

function SubmissionBadge({ submission }: SubmissionBadgeProps) {
  return (
    <div>
      <h2>Submission</h2>
      <p>ID: {submission.id}</p>
      <p>User ID: {submission.userId}</p>
      <p>Course ID: {submission.courseId}</p>
      <p>Date: {submission.submittedAt.toDateString()}</p>
    </div>
  );
}

export default SubmissionBadge;