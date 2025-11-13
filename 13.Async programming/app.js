/*
* Javascript works asynchron in three workspace
- Timing
- Events
- Http requests !!!important
*/

console.log("a");

setTimeout(() => {
    console.log("e");
}, 100);

setTimeout(() => {
    console.log("d");
}, 50);

setTimeout(() => {
    console.log("c"); // * Example to show that sync working code is 
    // * prior than async that is why js make sync work first, async after
}, 0);

console.log("b");

setTimeout(() => {
    console.log("    ");
}, 101);

// * Example Async problem

const users = [
    {
        userId: 1,
        post: " Post 1 by A"
    },

    {
        userId: 1,
        post: " Post 2 by A"
    },
    {
        userId: 1,
        post: " Post 3 by B"
    },
    {
        userId: 2,
        post: " Post 1 by B"
    },
    {
        userId: 2,
        post: " Post 2 by B"
    },
    {
        userId: 3,
        post: " Post 1 by C"
    }
];

function getUserId() {
    setTimeout(() => {
        return 3;
    }, 100);
}

function getPostByUserId(userId) {
    setTimeout(() => {
        users.forEach(e => {
            if (e.userId === userId) {
                console.log(e.post);
            }
        })
    }, 150);
}

let userId = getUserId();
getPostByUserId(userId);



// * For solving async problem : callback(old, ineffective)
// * - promise - async await

// * Callback - passes function as a parametr to make async to sync


function getName(callback) {
    setTimeout(() => {
        let name = "Enes";
        callback(name);
    }, 700);
}

function getSurname(name, callback) {
    setTimeout(() => {
        let surname = "Bayram";
        callback(surname);
    }, 500);
}

getName((name) => {
    getSurname(name, (surname) => {
        console.log(`Name: ${name} Surname: ${surname}`);
    })
});
// getName();
// getSurname();






