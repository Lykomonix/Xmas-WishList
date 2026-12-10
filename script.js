import { userService, itemService } from "./service.js";

const selectWhoami = document.getElementById("whoami");
const inputUser = document.getElementById("newUser");
const sectionItem = document.getElementById("itemList");

let users = [];
let items = [];

// Visual Function

function addOptionUser(user) {
    let userOption = document.createElement("option");
    userOption.value = user.id;
    userOption.text = user.Name;
    selectWhoami.appendChild(userOption)
}

function updateListItem() {
    let child = sectionItem.lastElementChild;
    while (child) {
        sectionItem.removeChild(child);
        child = sectionItem.lastElementChild;
    }

    items.forEach(item => {
        addDivItem(item);
    });
}

function addDivItem(item) {
    let userDiv = document.createElement("div");
    let userImg = document.createElement("img");
    let userName = document.createElement("p");
    let userPrice = document.createElement("p");
    let userLink = document.createElement("a");

    let offerButton = document.createElement("button");

    userDiv.id = "item-" + item.id;
    userImg.src = item.Image;
    userName.textContent = item.Name;
    userPrice.textContent = item.Price;
    userLink.href = item.Link;
    userLink.text = "Aller vers le site";

    offerButton.textContent = "Offrir"
    offerButton.addEventListener("click", updateOffer);

    userDiv.appendChild(userImg);
    userDiv.appendChild(userName);
    userDiv.appendChild(userPrice);
    userDiv.appendChild(userLink);
    userDiv.appendChild(offerButton);

    sectionItem.appendChild(userDiv);
}

// Action Handlers

async function createUser() {
    let user = await userService.createUser(inputUser.value);
    addOptionUser(user[0]);
    inputUser.value = "";
}

async function updateOffer(item, user) {
    let newItem = item;
    newItem.user_Id = user.id;
    itemService.updateItem(newItem);
    updateListItem();
}
// Timed Function

async function start() {
    users = await userService.getUsers();
    users.forEach(user => {
        addOptionUser(user);
    });

    items = await itemService.getItems();
    updateListItem();
}

start();
document.getElementById("addUserButton").addEventListener("click", createUser);
