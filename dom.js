let btn = document.querySelector("#btn");
let container = document.querySelector(".container");
let API = "https://jsonplaceholder.typicode.com/users";

btn.addEventListener("click", () => {
  getData();
});

async function getData() {
  try {
    let res = await fetch(API);
    let data = await res.json();
    console.log(data);
    container.innerHTML = data
      .map((el) => {
        return `<div class="block">
        <h1>name: ${el.name}</h1>
        <h3>email: ${el.email}</h3>
        <h5>phone: ${el.phone}</h5>
        <h4>company: ${el.company.name}<h4>
        </div>`;
      })
      .join(" ");
  } catch (error) {
    console.log("Error");
  }
}
