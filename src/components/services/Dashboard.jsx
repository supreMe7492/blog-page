async function getPublishedPosts() {
  const data = await fetch("http://localhost:3000/", {
    method: "GET",
  });
  const response = await data.json();

  return response;
}

async function getPublishedPost(postId) {
  const data = await fetch(`http://localhost:3000/${parseInt(postId)}`, {
    method: "GET",
  });
  const response = await data.json();

  return response;
}

export { getPublishedPosts, getPublishedPost };
