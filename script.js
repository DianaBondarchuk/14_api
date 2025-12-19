const usersDiv = document.getElementById("users");
const userInfo = document.getElementById("userInfo");
const postsDiv = document.getElementById("posts");
const postsTitle = document.getElementById("postsTitle");

let currentUserId = null;

async function fetchUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            console.log(response.status);
            return;
        }

        const users = await response.json();
        displayUsers(users.slice(0, 6));
    } catch (error) {
        console.error(error);
    }
}

function displayUsers(users) {
    usersDiv.innerHTML = "";

    for (const user of users) {
        const col = document.createElement("div");
        col.classList.add("col-4");

        col.innerHTML = `<div class="user-btn">${user.name}</div>`;

        col.addEventListener("click", () => selectUser(user, col));

        usersDiv.appendChild(col);
    }
}

function selectUser(user, col) {
    document
        .querySelectorAll(".user-btn")
        .forEach(btn => btn.classList.remove("active"));

    col.querySelector(".user-btn").classList.add("active");

    currentUserId = user.id;
    postsDiv.innerHTML = "";
    postsTitle.classList.add("d-none");

    document.getElementById("name").textContent = user.name;
    document.getElementById("username").textContent = user.username;
    document.getElementById(
        "address"
    ).textContent = `${user.address.city}, ${user.address.street}`;
    document.getElementById("email").textContent = user.email;
    document.getElementById("phone").textContent = user.phone;
    document.getElementById("website").textContent = user.website;

    userInfo.classList.remove("d-none");
}

async function fetchPosts() {
    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts?userId=${currentUserId}`
        );

        if (!response.ok) {
            console.log(response.status);
            return;
        }

        const posts = await response.json();
        displayPosts(posts);
    } catch (error) {
        console.error(error);
    }
}

function displayPosts(posts) {
    postsDiv.innerHTML = "";
    postsTitle.classList.remove("d-none");

    for (const post of posts) {
        const col = document.createElement("div");
        col.classList.add("col-6");

        col.innerHTML = `
            <div class="post">
                <div class="post-title">${post.title}</div>
                <div>${post.body}</div>
            </div>
        `;

        postsDiv.appendChild(col);
    }
}

document
    .getElementById("showPosts")
    .addEventListener("click", fetchPosts);

document.addEventListener("DOMContentLoaded", fetchUsers);
