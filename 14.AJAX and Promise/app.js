// * AJAX (OLD)

const xhr = new XMLHttpRequest();
// status(200 = success) - readyState(4 = done) - pnreadystatechange

xhr.onreadystatechange = function (params) {
    if (this.readyState == 4 & this.status == 200) {
        // TODO
    }
}

// * Example

function prepareURLForComments(url, id) {
    if (id === null) {
        return url;
    } else {
        return `${url}?postId=${id}`;
    }
}

function prepareURLForPosts(url, id) {
    if (id === null) {
        return url;
    } else {
        return `${url}?userId=${id}`;
    }
}

function getComments(url, id) {
    let newURL = prepareURLForComments(url, id);
    const xhrr = new XMLHttpRequest();
    xhrr.addEventListener("readystatechange", () => {
        if (xhrr.readyState === 4 & xhrr.status === 200) {
            console.log(JSON.parse(xhrr.responseText));
        }
    })

    xhrr.open("GET", newURL);
    xhrr.send();
}

getComments("https://jsonplaceholder.typicode.com/comments", 1);


// * Promise
// * Mods:
// - pending
// - fullfilled(resolver)
// - rejected

let flag = true;

// const promise1 = new Promise((resolve, reject) => {
//     (flag) ? resolve("Promise succeed") : resolve("Promise rejected");
// })

// console.log(promise1);


function createPromise() {
    return new Promise((resolve, reject) => {
        (flag) ? resolve("Promise succeed") : reject("Promise rejected")
    });
}

createPromise().then(response => {
    console.log(response);
}).catch(error => {
    console.log(error);
}).finally(() => { console.log("Check ended"); })

// * Promise + Xmlhttprequest

function readStudents(url) {
    return new Promise((resolve, reject) => {
        let xhr = new XMLHttpRequest();
        try {
            xhr.addEventListener("readystatechange", () => {
                if (xhr.readyState === 4 & xhr.status === 200) {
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

readStudents("studens.json").then(
    (response)=> console.log(response)
).catch((error) => {
    console.log(error);
}).finally(() => {
    console.log("Students file has been read");
})

// Read from JSON placeholder

function getUsers(url) {
    return new Promise((resolve, reject) => {
        let xhr = new XMLHttpRequest();
        try {
            xhr.addEventListener("readystatechange", () => {
                if (xhr.readyState === 4 & xhr.status === 200) {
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

function getCommentsByUserID(url) {
    return new Promise((resolve, reject) => {
        let xhr = new XMLHttpRequest();
        try {
            xhr.addEventListener("readystatechange", () => {
                if (xhr.readyState === 4 & xhr.status === 200) {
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


getUsers("https://jsonplaceholder.typicode.com/users/3").then((data) =>{
   return getCommentsByUserID(`https://jsonplaceholder.typicode.com/comments/${data.id}`);
}).then((response) => {
    console.log(response);
}).catch((error) =>{
    console.log(error);
})

// * Promise.all()

const promise2 = Promise.resolve("1 Done");
const promise3 = Promise.resolve("2 Done");
const promise4 = new Promise((resolve, reject) => {
    resolve("3 Done");
})

Promise.all([promise2, promise3, promise4]) // if all correct, entering then
.then((response) => console.log(response)).catch((error) => {
    console.log(console.error());
}).finally(() => {
    console.log("");
})



function readStudentsById(id) {
    let promise = new Promise((resolve, reject) => {
        let xht = new XMLHttpRequest();
        try {
            xht.addEventListener("readystatechange", () =>{
                if(xht.readyState === 4 & xht.status === 200){
                    resolve(JSON.parse(xht.responseText));
                }
            })
        } catch (error) {
            reject(error);
        }

        xht.open("GET", "studens.json");
        xht.send();
    })

    promise.then((dataSet)=>{
        dataSet.forEach(element => {
            if(element.id === 1){
                console.log(element);
            }
        });
    }).catch(error => {
        console.log(error);
    })

}

readStudentsById(1);

