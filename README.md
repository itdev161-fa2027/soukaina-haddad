# soukaina-haddad Hello, this is my first change!

## Final Project Enhancement

### Enhancements Implemented

- Comments

### Video Demonstration

(https://drive.google.com/file/d/1b2MDRwGj6tg53l8mlL3I5I7LzHOD5ZOq/view?usp=sharing)

### Features Added

- Every post page has a Comments section that shows each comment with the commenter's name and the date, or "No comments yet." when there are none
- Anyone can read the comments, including visitors who are not logged in
- A logged-in user can add a comment from the post page, and it shows up right away
- Visitors see a link to log in instead of the comment form
- The author of a comment sees Edit and Delete buttons on it, and other users do not
- Editing a comment uses the same form with Save and Cancel buttons
- Deleting a comment asks for a confirmation first
- Empty comments and comments over 500 characters are rejected with an error message
- When a post is deleted, its comments are deleted too

### Technical Implementation

- Back end: created `models/Comment.js` with post, user, body, and createDate fields, and added four routes to `server.js` in the same style as the post routes: `POST /api/posts/:postId/comments`, `GET /api/posts/:postId/comments`, `PUT /api/comments/:id`, and `DELETE /api/comments/:id`. Updated `DELETE /api/posts/:id` to also delete the post's comments.
- Front end: added `getComments`, `createComment`, `updateComment`, and `deleteComment` to `client/src/services/api.js`, created the `CommentList`, `CommentItem`, and `CommentForm` components, each with its own CSS file, and updated `pages/PostDetail.jsx` to load and show the comments.
- Libraries used: Express, Mongoose, express-validator, and the auth middleware on the back end, and React, React Router, and axios on the front end. These were already in the project from Activities 1-9.
- Challenge: the Activity 8 interceptor logs the user out on a 401, so the routes send a 403 when someone tries to edit or delete a comment they did not write.
- Challenge: in Postman I got 404 errors because I used the wrong id in the URL. I solved it by sending a GET request first and copying the right post or comment id.
- Challenge: I wanted the list to update right away after adding, editing, or deleting a comment. Since the routes return the saved comment with the user's name, I update the list in state instead of loading all the comments again.

### New Dependencies

- None. The comments feature only uses packages that were already in the project.

### Setup Instructions

1. Install the back-end dependencies in the project root: `npm install`
2. Install the front-end dependencies: `cd client`, then `npm install`
3. Create a `.env` file in the project root with `MONGO_URI` and `JWT_SECRET` (the comments feature does not add any new variables)
4. Start the back end in the project root: `npm run server`
5. Start the front end in a second terminal: `cd client`, then `npm run dev`
