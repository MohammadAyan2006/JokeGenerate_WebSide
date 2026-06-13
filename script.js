// const child = document.querySelector(".child");
// const btn = document.querySelector(".btn");

// function getJoke(){
//     fetch("https://official-joke-api.appspot.com/random_joke")
//     .then(response => response.json())
//     .then((data)=>{
//         child.innerHTML = `
//             Q : ${data.setup} <br>
//             A : ${data.punchline}
//         `
//     })
//     .then(error => console.log(error))
// }


// btn.addEventListener("click", getJoke);



const child =document.querySelector(".child");
const btn =document.querySelector(".btn");

function getJoke(){
fetch("https://official-joke-api.appspot.com/random_joke")
.then(response => response.json())
.then((data)=>{
    child.innerHTML = `
    Q : ${data.setup} <br>
    A : ${data.punchline}
    `
    //console.log(data)
})
.then(error => console.log(error))
}

btn.addEventListener("click", getJoke);

