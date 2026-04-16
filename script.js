const API_URL = "https://jsonplaceholder.typicode.com/posts";
const postsContainer = document.getElementById("posts");
const form = document.getElementById("postForm");

// GET
async function getPosts() {
  try {
    const response = await fetch(API_URL);
    const posts = await response.json();

    postsContainer.innerHTML = "";

    posts.slice(0, 5).forEach(post => {
      renderPost(post);
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
}

// Render posts
function renderPost(post) {
  const div = document.createElement("div");
  div.classList.add("post");

  div.innerHTML = `
    <h3>${post.title}</h3>
    <p>${post.body}</p>
    <div class="actions">
      <button onclick="editPost(${post.id})">Edit</button>
      <button onclick="deletePost(${post.id})">Delete</button>
    </div>
  `;

  postsContainer.appendChild(div);
}

// POST
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const body = document.getElementById("body").value;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, body })
    });

    const newPost = await response.json();
    renderPost(newPost);

    form.reset();
  } catch (error) {
    console.error("Error adding post:", error);
  }
});

// PATCH
async function editPost(id) {
  const newTitle = prompt("Enter new title:");
  if (!newTitle) return;

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title: newTitle })
    });

    alert("Updated (mock API)");
    getPosts();
  } catch (error) {
    console.error("Error updating:", error);
  }
}

// DELETE
async function deletePost(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    alert("Deleted (mock API)");
    getPosts();
  } catch (error) {
    console.error("Error deleting:", error);
  }
}

// Load on start
getPosts();