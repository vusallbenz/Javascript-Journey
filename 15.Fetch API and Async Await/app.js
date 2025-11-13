// * callback -> promise
// * xmlhttprequest -> Fetch API


function returnData(url) {
    return new Promise((resolve, reject) => {
        let xhr = new XMLHttpRequest();
        try {

            xhr.addEventListener("readystatechange", () => {
                if (xhr.readyState === 4 && xhr.status === 200) {
                    resolve(JSON.parse(xhr.responseText));
                }
            })
        } catch (error) {
            reject(error);
        }
        xhr.open("GET", url);
        xhr.send();
    })
}

returnData("https://jsonplaceholder.typicode.com/posts")
    .then(dataSet => { 
        let res = dataSet.find(data => (data.id === 98));
        console.log(res); 
    })
    .catch (error => console.log(error));

// * OR by fetch

fetch("https://jsonplaceholder.typicode.com/posts")
.then(response => response.json())
.then(dataSet => {
    console.log(dataSet.find((element) => element.userId === 10));
})
.catch (error => console.log(error));

console.log("--------------------------");

// * Async Await 

async function hello() {
    return "Hello World";
} // Returns promise

console.log(hello());


document.querySelector("#clearButton").addEventListener("click", async () =>{
    const responsePost = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const postSet = await responsePost.json();

    // OR

    const postSet1 = await (await fetch("https://jsonplaceholder.typicode.com/posts/1")).json();

    console.log(postSet);
})
/*
* We use async keyword since await keyword can be used only in async functions
* await keywords leads to related function to work and end, after then next
* function to end
*/




