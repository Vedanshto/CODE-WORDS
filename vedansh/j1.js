function createPost() {
    // Predefined profile picture URL
    const profilePic = "pic/p4.jpg"; // Use the profile picture the user already has
    const postPic = prompt("Enter the URL for the post image:", "pic/p2.jpg");
    const caption = prompt("Enter the caption for the post:", "This is about the post");

    // Creating the div element for the new post
    const inPostDiv = document.createElement("div");
    inPostDiv.classList.add("in_post");

    // Creating and adding the top section (profile and name)
    const topIdDiv = document.createElement("div");
    topIdDiv.classList.add("top_id");

    const profileImg = document.createElement("img");
    profileImg.src = profilePic; // Use the predefined profile picture
    profileImg.alt = "PROFILE PIC";
    profileImg.style.height = "50px";
    profileImg.style.width = "50px";
    profileImg.style.borderRadius = "50px";

    const profileTextDiv = document.createElement("div");
    profileTextDiv.style.justifySelf = "center";
    profileTextDiv.style.alignSelf = "center";
    profileTextDiv.innerHTML = "Vedansh Tomar<br>Vedanshtomar48@gmail.com";

    topIdDiv.appendChild(profileImg);
    topIdDiv.appendChild(profileTextDiv);

    // Creating and adding the post image
    const p1Div = document.createElement("div");
    p1Div.classList.add("p1");

    const postImg = document.createElement("img");
    postImg.src = postPic || "pic/p2.jpg";
    postImg.alt = "";
    postImg.style.height = "300px";
    postImg.style.width = "500px";

    p1Div.appendChild(postImg);

    // Creating and adding the bottom section (like, comment, caption)
    const b1Div = document.createElement("div");
    b1Div.classList.add("b1");

    const likeIcon = document.createElement("img");
    likeIcon.src = "svg/like.png";
    likeIcon.style.height = "20px";
    likeIcon.style.alignSelf = "center";

    const commentIcon = document.createElement("img");
    commentIcon.src = "svg/comment.png";
    commentIcon.style.height = "20px";
    commentIcon.style.alignSelf = "center";

    const postDescription = document.createElement("p");
    postDescription.innerText = caption || "This is about the post";

    b1Div.appendChild(likeIcon);
    b1Div.appendChild(commentIcon);
    b1Div.appendChild(postDescription);

    // Append all elements to the main post container
    inPostDiv.appendChild(topIdDiv);
    inPostDiv.appendChild(p1Div);
    inPostDiv.appendChild(b1Div);

    // Append the new post to the container on the page
    document.getElementById("post-container").appendChild(inPostDiv);
}
