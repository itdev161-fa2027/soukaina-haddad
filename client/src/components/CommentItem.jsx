import { useState } from 'react';
import CommentForm from './CommentForm';
import './CommentItem.css';

const CommentItem = ({ comment, user, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleUpdate = async (body) => {
    await onUpdate(comment._id, body);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await onDelete(comment._id);
      } catch (err) {
        const errorMsg =
          err.response?.data?.msg ||
          'Failed to delete comment. Please try again.';
        alert(errorMsg);
      }
    }
  };

  // Check if current user wrote the comment
  const canModify = user && user.id === comment.user?._id;

  return (
    <div className="comment-item">
      <div className="comment-meta">
        <span className="comment-author">{comment.user?.name || 'Unknown'}</span>
        <span className="comment-date">{formatDate(comment.createDate)}</span>
      </div>
      {isEditing ? (
        <CommentForm
          mode="edit"
          initialBody={comment.body}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <p className="comment-body">{comment.body}</p>
          {canModify && (
            <div className="comment-actions">
              <button onClick={() => setIsEditing(true)} className="comment-edit-button">
                Edit
              </button>
              <button onClick={handleDelete} className="comment-delete-button">
                Delete
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CommentItem;
