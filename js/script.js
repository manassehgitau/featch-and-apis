const name = document.querySelector("#name");
const phone = document.querySelector("#phone");
const email = document.querySelector("#email");

// axios.get('https://jsonplaceholder.typicode.com/users/10')
// .then(function(response){
//     // console.log(response.data);
//     name.textContent = `name: ${response.data.name}`;
//     email.textContent = `Email: ${response.data.email}`;
//     phone.textContent = `Phone: ${response.data.phone}`;
// })
// .catch(function(error){
//     console.log(error);
//     name.textContent = 'Could not load the data';
// })

async function getDetails() {
  try {
    let response = await axios.get(
      "https://jsonplaceholder.typicode.com/users/11",
    );
    console.log(response.data);
    name.textContent = `name: ${response.data.name}`;
    email.textContent = `Email: ${response.data.email}`;
    phone.textContent = `Phone: ${response.data.phone}`;
  } catch (response) {
    console.log(response);
    name.textContent = "Could not load the data from API";
  }
}

// getDetails();

async function getAllUsers(){
    try {
        let response = await axios.get("https://jsonplaceholder.typicode.com/users");
        //DRY - Don't Repeat Yourself
        let users = response.data;
        console.log(response.data);
        console.log(response);

        // for (const user of response.data){
        //     console.log(user.name);
        // }

        const allUsers  = users.map(user => user.name);
        console.log(users);

        const filteredUser = users.filter(user => user.name.includes("Clementine Bauch"));
        console.log(filteredUser);

        
        console.log(`Filtered user: ${filteredUser[0].name}`);
    } catch (error) {
        
    }
}

// getAllUsers();

// GET method - reads the data 
// POST method = creates the data in the server

// async function createPost(){
//     let payload = {
//         userId: '10',
//         title: 'How to use Axios with POST Method',
//         body: 'lsfjklgfnsjkgdngjkdcgnkfjdikfjofjop'
//     }
//     let response = await  axios.post('https://jsonplaceholder.typicode.com/posts', payload);
//     console.log(response);
//     console.log(`success! The Id is: ${response.data.id}`);
// }

// createPost();

// async function createPost() {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json'
//     },
//     body: JSON.stringify({
//       title: 'My Post',
//       body: 'This is the content',
//       userId: 1
//     })
//   });
//   const data = await response.json();
//   console.log(data);
// }

// createPost();

async function getMissingUser() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/9999');
  console.log(response.status); // 404
  console.log(response.ok);     // false
  const data = await response.json();
  console.log(data); // {} — no error thrown!
}

// getMissingUser();

async function getUserSafe(id) {
  try {
    const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
    const data = response.data;
    console.log(data);
    return data;
  } catch (error) {
    console.error('Something went wrong:', error);
    return null;
  }
}


console.log(getUserSafe(2));
console.log(getUserSafe(99));
