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

getDetails();
