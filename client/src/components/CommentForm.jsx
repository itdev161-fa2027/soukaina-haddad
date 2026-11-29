import { useState } from 'react';
import './CommentForm.css';

const CommentForm = ({ mode, initialBody, onSubmit, onCancel }) => {
  const [body, setBody] = useState(initialBody || '');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setBody(e.target.value);
    // Clear the error when user starts typing
    if (error) {
      setError(null);
    }
  };

  const validateForm = () => {
    if (!body.trim()) {
      setError('Comment is required');
      return false;
    }

    if (body.trim().length > 500) {
      setError('Comment must be 500 characters or less');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await onSubmit(body.trim());

      // Clear the form after adding a new comment
      if (mode === 'create') {
        setBody('');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.errors?.[0]?.msg ||
        err.response?.data?.msg ||
        'Failed to save comment. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <textarea
        name="body"
        value={body}
        onChange={onChange}
        placeholder="Write a comment..."
        rows="3"
        className={error ? 'input-error' : ''}
        disabled={loading}
      />
      <div className="comment-form-footer">
        <span className="char-count">{body.trim().length}/500</span>
        {error && <span className="field-error">{error}</span>}
      </div>
      <div className="comment-form-actions">
        <button type="submit" className="comment-submit-button" disabled={loading}>
          {loading
            ? 'Saving...'
            : mode === 'create'
            ? 'Add Comment'
            : 'Save'}
        </button>
        {mode === 'edit' && (
          <button
            type="button"
            onClick={onCancel}
            className="comment-cancel-button"
            disabled={loading}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CommentForm;
