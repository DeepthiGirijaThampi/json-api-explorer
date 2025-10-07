
/*Instructions
You will add interaction with a public API to the small web application in this
https://github.com/LaunchCodeEducation/json-api-explorer Github repo by sending
and receiving JSON data using the fetch() method in JavaScript. This activity
reinforces how to:
● Make HTTP GET and POST requests
● Parse and display JSON responses
● Handle errors and loading states in asynchronous code
● Build user interfaces that reflect dynamic data


Tasks
    1. Fetch and Display Posts
    ● Use fetch() to retrieve a list of posts from
    https://jsonplaceholder.typicode.com/posts
    ● Convert the response to JSON
    ● Dynamically render the post titles and bodies inside the #postList div
*/




// fetchPosts();


/*  2. Create and Send a New Post
    ● Add a form with title and body fields
    ● Use fetch() with the POST method to send the data as JSON to the API
    ● Show a confirmation message with the response data
*/
const postList = document.getElementById('postList');
const submit = document.getElementById('submitButton');
const bodyInput = document.getElementById('bodyInput');
const titleInput = document.getElementById('titleInput');
const formSuccess = document.getElementById('formSuccess');
const formError = document.getElementById('formError');
const error = document.getElementById('error');
const fetchPosts = document.getElementById('fetchButton');
let isLoading = false;

const loading = document.createElement('div');
loading.id = 'loading';
loading.textContent = 'Loading...';
loading.style.display = 'none';
postList.parentNode.insertBefore(loading, postList);  

submit.addEventListener('click', event => {
    showPost(event);

    titleInput.value = '';
    bodyInput.value = '';
})

fetchPosts.addEventListener('click', fetchPostsfunction);


function setLoading(isLoading){

// loading.hidden = !isLoading;
loading.style.display = isLoading ? 'block' : 'none';
 
}

function fetchPostsfunction() {
    setLoading(true);
   
    error.textContent = '';

    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(function(response) {
    if(!response.ok){
        throw new Error('Failed to fetch posts');
    }
    return response.json();
    }).then((data)=>{
    //console.log(data);

    for (let post in data) {
       
    postList.innerHTML += 
    `
    <h1>Title : ${data[post].title} </h1>
    <p>${data[post].body}</p>
    `;
    }
    setLoading(false)
    });

}

function renderPost(data) {
    formSuccess.innerHTML =
    `<h1>Title: ${data.title}</h1>
    <p>Body: ${data.body}</p>`
    
}

function showPost(event) {
    event.preventDefault();
    formError.textContent = '';
    formSuccess.textContent = '';

    const title = titleInput.value;
    const body = bodyInput.value;

    if(!title || !body) {
        formError.textContent = "Aw shucks";
        return;
    }

    const newPost = { title, body};
    
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(newPost)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to create post');
        }
        return response.json();
    }).then(post =>{
        console.log(post)
        renderPost(post);
    })
}



/*
    3. Add Loading and Error States
    ● Show a “Loading…” message while the fetch is in progress
    ● Display an error message if the fetch fails


Deliverables:
    ● A working fetch call that loads and displays posts
    1
    ● A functional form that submits data via POST
    ● Error handling and user feedback (e.g., loading spinner or error messages)
    ● Clean and well-commented JavaScript code
    💡 Extensions
    ● Allow users to delete posts using a DELETE request
    ● Allow users to filter posts by keyword using an input field
    ○ Use async/await instead of .then()

Setup
    1. As you work on this tasks, you will need to use the free JSONPlaceholder API:
    https://jsonplaceholder.typicode.com/
    ● GET endpoint: /posts — Retrieve a list of posts
    ● POST endpoint: /posts — Submit a new post (mocked — no real data
    is created)
    2. Make sure you follow all of these steps when you complete work in our
*/
