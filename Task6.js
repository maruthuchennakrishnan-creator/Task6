setInterval(function (){
    let date = new Date();

    let hours = date.getHours();
    let minuts = date.getMinutes();
    let seconds = date.getSeconds();


console.log(hours + ":" + minuts + ":" + seconds );
},1000);



let birthDay = prompt("Enter You birth Year:")

let runningYear = new Date().getFullYear();

let age = runningYear - birthDay;

console.log("My Age is : " + age);

console.log("Website Loading...");

setTimeout(function () {
    console.log("Website Loaded Successfully");
}, 3000);


let reminder = setInterval(function () {
    console.log("Take a short break");
}, 5000);

setTimeout(function () {
    clearInterval(reminder);
    console.log("Reminder stopped");
}, 20000);

console.log("Order Placed");

setTimeout(function () {
    console.log("Order Preparing");
}, 2000);

setTimeout(function () {
    console.log("Out for Delivery");
}, 5000);

setTimeout(function () {
    console.log("Order Delivered");
}, 8000);

fetch("https://jsonplaceholder.typicode.com/todos/")
.then(function(response){
    return response.json();
})
.then(function(data){
    data.forEach(function(todo){
        console.log(todo.title);
    });
});

fetch("https://jsonplaceholder.typicode.com/todos/")
.then(function(response){
    return response.json();
})
.then(function(data){
    console.log("Data received");
})
.catch(function(){
    console.log("Server Error");
})
.finally(function(){
    console.log("Process Completed");
});

let time = 10;

let countdown = setInterval(function () {
    console.log(time);
    time--;

    if (time < 0) {
        clearInterval(countdown);
        console.log("Meeting Started");
    }
}, 1000);

console.log("User Logged In");

setTimeout(function () {
    console.log("Session Expired. Please Login Again");
}, 10000);