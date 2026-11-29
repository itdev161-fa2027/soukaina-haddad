import './CommentItem.css';

const CommentItem = ({ comment }) => {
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

  return (
    <div className="comment-item">
      <div className="comment-meta">
        <span className="comment-author">{comment.user?.name || 'Unknown'}</span>
        <span className="comment-date">{formatDate(comment.createDate)}</span>
      </div>
      <p className="comment-body">{comment.body}</p>
    </div>
  );
};

export default CommentItem;
