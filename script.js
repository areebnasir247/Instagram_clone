
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. POST LIKE BUTTONS
    // =====================================

    document.querySelectorAll(".heart").forEach(function (heart) {

        heart.addEventListener("change", function () {

            const img = this.nextElementSibling;

            if (img) {
                img.src = this.checked
                    ? "images/like-red.png"
                    : "images/heart_icon.png";
            }

        });

    });


    // =====================================
    // 2. FOLLOW BUTTONS
    // =====================================

    document.querySelectorAll(".follow-btn").forEach(function (btn) {

        btn.addEventListener("click", function () {

            this.innerText =
                this.innerText.trim() === "Follow"
                    ? "Following"
                    : "Follow";

        });

    });


    // =====================================
    // 3. POST COMMENTS SYSTEM
    // =====================================

    const postOverlay = document.getElementById("commentsOverlay");
    const postClose = document.getElementById("closeComments");
    const postForm = document.getElementById("commentForm");
    const postInput = document.getElementById("commentText");
    const postList = document.getElementById("commentsList");

    let currentPost = null;

    const postComments = new Map();


    if (postOverlay && postClose && postForm && postInput && postList) {

        // OPEN POST COMMENTS

        document.querySelectorAll(".comment-trigger").forEach(function (btn) {

            btn.addEventListener("click", function () {

                currentPost = this.closest(".box");

                if (!currentPost) return;

                if (!postComments.has(currentPost)) {
                    postComments.set(currentPost, []);
                }

                renderPostComments();

                postOverlay.classList.add("active");

                postInput.focus();

            });

        });


        // DISPLAY POST COMMENTS

        function renderPostComments() {

            postList.innerHTML = "";

            const comments = postComments.get(currentPost) || [];

            comments.forEach(function (comment) {

                const item = document.createElement("div");
                item.className = "comment-item";

                const message = document.createElement("span");
                message.textContent = comment.text;

                const like = document.createElement("button");
                like.className = "comment-like";
                like.type = "button";
                like.textContent = comment.liked ? "♥" : "♡";

                if (comment.liked) {
                    like.classList.add("liked");
                }

                like.addEventListener("click", function () {

                    comment.liked = !comment.liked;

                    renderPostComments();

                });

                item.append(message, like);

                postList.appendChild(item);

            });

        }


        // ADD POST COMMENT

        postForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const text = postInput.value.trim();

            if (!text || !currentPost) return;

            postComments.get(currentPost).push({
                text: text,
                liked: false
            });

            postInput.value = "";

            renderPostComments();

            postList.scrollTop = postList.scrollHeight;

        });


        // CLOSE POST COMMENTS

        postClose.addEventListener("click", function () {

            postOverlay.classList.remove("active");

        });


        postOverlay.addEventListener("click", function (e) {

            if (e.target === postOverlay) {
                postOverlay.classList.remove("active");
            }

        });

    }


    // =====================================
    // 4. REELS LIKE BUTTONS
    // =====================================

    document.querySelectorAll(".reel-like-trigger").forEach(function (btn) {

        btn.addEventListener("click", function () {

            const img = this.querySelector("img");

            if (!img) return;

            const liked = this.classList.toggle("liked");

            img.src = liked
                ? "images/like-red.png"
                : "images/like.png";

        });

    });


    // =====================================
    // 5. REELS COMMENTS SYSTEM
    // =====================================

    const reelsOverlay = document.getElementById("reelsCommentsOverlay");
    const reelsClose = document.getElementById("closeReelsComments");
    const reelsForm = document.getElementById("reelsCommentForm");
    const reelsInput = document.getElementById("reelsCommentText");
    const reelsList = document.getElementById("reelsCommentsList");

    let currentReel = null;

    const reelComments = new Map();


    if (reelsOverlay && reelsClose && reelsForm && reelsInput && reelsList) {

        // OPEN REEL COMMENTS

        document.querySelectorAll(".reel-comment-trigger").forEach(function (btn) {

            btn.addEventListener("click", function () {

                currentReel = this.closest(".reel");

                if (!currentReel) return;

                if (!reelComments.has(currentReel)) {
                    reelComments.set(currentReel, []);
                }

                renderReelComments();

                reelsOverlay.classList.add("active");

                reelsInput.focus();

            });

        });


        // DISPLAY REEL COMMENTS

        function renderReelComments() {

            reelsList.innerHTML = "";

            const comments = reelComments.get(currentReel) || [];

            comments.forEach(function (comment) {

                const item = document.createElement("div");
                item.className = "comment-item";

                const message = document.createElement("span");
                message.textContent = comment.text;

                const like = document.createElement("button");
                like.className = "comment-like";
                like.type = "button";
                like.textContent = comment.liked ? "♥" : "♡";

                if (comment.liked) {
                    like.classList.add("liked");
                }

                like.addEventListener("click", function () {

                    comment.liked = !comment.liked;

                    renderReelComments();

                });

                item.append(message, like);

                reelsList.appendChild(item);

            });

        }


        // ADD REEL COMMENT

        reelsForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const text = reelsInput.value.trim();

            if (!text || !currentReel) return;

            reelComments.get(currentReel).push({
                text: text,
                liked: false
            });

            reelsInput.value = "";

            renderReelComments();

            reelsList.scrollTop = reelsList.scrollHeight;

        });


        // CLOSE REEL COMMENTS

        reelsClose.addEventListener("click", function () {

            reelsOverlay.classList.remove("active");

        });


        reelsOverlay.addEventListener("click", function (e) {

            if (e.target === reelsOverlay) {
                reelsOverlay.classList.remove("active");
            }

        });

    }

});
