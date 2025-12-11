import axios from "axios"

async function fetchUserAndPosts(userId) {
  const userUrl = `https://jsonplaceholder.typicode.com/users/${userId}`
  const postsUrl = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`

  const [user, posts] = await Promise.all([
    axios.get(userUrl).then(r => r.data),
    axios.get(postsUrl).then(r => r.data)
  ])

  return { user, posts }
}

fetchUserAndPosts(5)
  .then(res => console.log(res))
  .catch(err => console.error("Error:", err))
