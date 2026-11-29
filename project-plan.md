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

## Milestone 2: Progress

Task status:

1. Create the Comment model in models/Comment.js - done
2. Add the POST and GET comment routes to server.js and test them in Postman - done
3. Add the PUT and DELETE comment routes with the 403 author check and test them in Postman - done
4. Delete a post's comments when the post is deleted - done
5. Add the comment functions to client/src/services/api.js - not started
6. Create CommentItem and CommentList and show the comments in PostDetail - not started
7. Create CommentForm and use it to add comments when logged in - not started
8. Add editing and deleting with a confirmation to CommentItem for the comment's author - not started
9. Run every check in What I Will Test and fix anything that fails - not started
10. Test registering, logging in, and creating, editing, and deleting posts again - not started
11. Update the README and record the video - not started

What works now: The Comment model with post, user, body, and createDate fields ("Add Comment model"). A logged-in user can add a comment to a post, and anyone can get a post's comments with the author's name ("Add routes to create and get comments"). The author of a comment can edit and delete it, and any other user gets a 403 status ("Add routes to update and delete comments"). When a post is deleted, its comments are deleted too ("Delete a post's comments when the post is deleted"). I tested all of these routes in Postman with two users, John Doe and Jane Smith, including an empty comment (400), a request with no token (401), a post id that does not exist (404), and another user's edit and delete (403).

Changes to the plan: none

Problems: Postman could not send requests to localhost at first and showed a Cloud Agent error. I fixed it by switching to Postman's Desktop Agent. Some of my requests returned 404 because I used the wrong id in the URL, such as the user's id instead of the post's id, or a post I had already deleted. I fixed this by sending a GET request first and copying the right _id from the response. One request returned 401 because I opened a new tab and the x-auth-token header was not there, so I added the header again.

Remaining work: In Week 3 I will build the front end: add the comment functions to api.js, create CommentList, CommentItem, and CommentForm, show the comments in PostDetail, and add editing and deleting for the comment's author. In Week 4 I will run every check in What I Will Test, test the features from Activities 1-9 again, update the README, and record the video.

## AI Usage

Tools: Claude
What I used them for: compared the enhancement options and how much each one would change, helped me list the routes and components for the Comments enhancement, helped me write out the test checks and task order for this plan, helped me write the Comment model and the four comment routes in the same style as my post routes, and walked me through testing the routes in Postman
How I checked the result: I compared the plan with the Comments section of the Final Project Options and with my own server.js, auth middleware, and Post model to make sure the routes and fields match how my project already works. I tested every comment route in Postman as two different users before committing it, and checked that deleting a post also removed its comments.
