# Final Project Plan

## Milestone 1: Plan

Path: A

### Enhancement: Comments

What the user will see: Below each post there will be a Comments section that lists every comment with the commenter's name and the date. A logged-in user will see a form to add a comment, and the person who wrote a comment will see Edit and Delete buttons on it. A visitor can read all the comments but will not see the form or the buttons.

Back-end changes: Create models/Comment.js with post (reference to Post, required), user (reference to User, required), body (String, required, 1-500 characters), and createDate (Date, default Date.now). Add four routes to server.js next to the post routes: POST /api/posts/:postId/comments (protected with auth), GET /api/posts/:postId/comments (public, populate the user's name), PUT /api/comments/:id (protected, author only), and DELETE /api/comments/:id (protected, author only). Validate the body with express-validator like the post routes, and send a 403 status when someone who did not write the comment tries to edit or delete it. Update DELETE /api/posts/:id so it also deletes that post's comments with Comment.deleteMany().

Front-end changes: Add getComments, createComment, updateComment, and deleteComment to client/src/services/api.js. Create components/CommentList.jsx, components/CommentItem.jsx, and components/CommentForm.jsx, each with its own CSS file. CommentForm will be used both to add a comment and to edit one. Update pages/PostDetail.jsx to load and show the comments under the post, and only show CommentForm when a user is logged in.

New packages: none

What I will test:

- A logged-in user can add a comment, and it shows up right away under the post with their name and the date
- A visitor can read the comments but does not see the comment form or any Edit and Delete buttons
- The author of a comment can edit it, and the change is still there after refreshing the page
- The author of a comment can delete it after clicking OK in the confirmation, and clicking Cancel keeps it
- A different logged-in user does not see Edit and Delete on someone else's comment
- An edit or delete request for another user's comment sent from Postman gets a 403 status
- An empty comment and a comment over 500 characters are rejected with an error message
- When a post is deleted, its comments are removed from the database too

### Task List

1. Create the Comment model in models/Comment.js - Week 2
2. Add the POST and GET comment routes to server.js and test them in Postman - Week 2
3. Add the PUT and DELETE comment routes with the 403 author check and test them in Postman - Week 2
4. Delete a post's comments when the post is deleted - Week 2
5. Add the comment functions to client/src/services/api.js - Week 3
6. Create CommentItem and CommentList and show the comments in PostDetail - Week 3
7. Create CommentForm and use it to add comments when logged in - Week 3
8. Add editing and deleting with a confirmation to CommentItem for the comment's author - Week 3
9. Run every check in What I Will Test and fix anything that fails - Week 4
10. Test registering, logging in, and creating, editing, and deleting posts again - Week 4
11. Update the README and record the video - Week 4

### Questions or Risks

I am not sure of the best way to refresh the list after a comment is added, edited, or deleted, either by fetching the comments again or by updating the state directly. I will try fetching them again first since it is simpler, and change it if it feels slow. I also need to remember to use 403 and not 401 for the author check, because the Activity 8 interceptor logs the user out on a 401. I will test this in Postman before building the front end. Deleting a post's comments is another risk, since a mistake there could delete the wrong comments, so I will check the database in MongoDB Atlas after testing it.

## AI Usage

Tools: Claude
What I used them for: compared the enhancement options and how much each one would change, helped me list the routes and components for the Comments enhancement, and helped me write out the test checks and task order for this plan
How I checked the result: I compared the plan with the Comments section of the Final Project Options and with my own server.js, auth middleware, and Post model to make sure the routes and fields match how my project already works.
