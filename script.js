import { userService } from "./service.js";

const selectWhoami = document.getElementById("whoami");
const inputUser = document.getElementById("newUser");


let users = [];

function addUser(user) {
    let userOption = document.createElement("option");
    userOption.value = user.id;
    userOption.text = user.Name;
    selectWhoami.appendChild(userOption)
}

async function createUser() {
    let user = await userService.createUser(inputUser.value);
    addUser(user[0]);
    inputUser.value = "";
}

async function start() {
    users = await userService.getUsers()
    users.forEach(user => {
        addUser(user);
    });
}

start();
document.getElementById("addUser").addEventListener("click", createUser)
