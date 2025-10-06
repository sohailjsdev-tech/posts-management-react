import axios from 'axios'

// const api = axios.create({
//     baseURL:'https://jsonplaceholder.typicode.com'
// })

// get method
export const getPost = () =>{
    return axios.get("https://jsonplaceholder.typicode.com/posts")
}

// delate method
export const deletePost = (id) =>{
    return axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
}

// post method
export const postData = (post) =>{
    return axios.post("https://jsonplaceholder.typicode.com/posts",post)
}

// update method
export const updateData = (id,post) =>{
    return axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`,post)
}