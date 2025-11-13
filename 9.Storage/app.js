// * Session storage

sessionStorage.setItem("19", "Vusal");
sessionStorage.setItem("3192", "Zebani Efe");

sessionStorage.removeItem("3192");

let name = sessionStorage.getItem("19");

// todo: Clear all
sessionStorage.clear();

let names =["a", "b", "t"];
sessionStorage.setItem("names", JSON.stringify(names));

let nameS = JSON.parse(sessionStorage.getItem("names"));

// * Local storage method are the same with Session storage



