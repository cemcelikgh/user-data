import axios from 'axios';

async function getData(userId) {
  try {
    const userResponse = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const userInfo = userResponse.data;
    const postsResponse = await axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    const userPosts = postsResponse.data;
    const userData = {
      id: userInfo.id,
      name: userInfo.name,
      username: userInfo.username,
      email: userInfo.email,
      address: userInfo.address,
      phone: userInfo.phone,
      website: userInfo.website,
      company: userInfo.company,
      posts: userPosts
    }
    return userData;
  } catch (error) {
    console.error('Code: ' + error.code);
    console.error('Response Status: ' + error.response.status);
  };
}

export default getData;
