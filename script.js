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
    let userStatus = document.createElement("p");
    let userLink = document.createElement("a");
    let offerButton = document.createElement("button");

    const selectedUser = users.find(user => String(user.id) === selectWhoami.value);
    const isOffered = item.user_Id !== null && item.user_Id !== undefined;
    const isOwner = isOffered && selectedUser && String(item.user_Id) === String(selectedUser.id);
    const offeringUser = users.find(user => String(user.id) === String(item.user_Id));

    userDiv.id = "item-" + item.id;
    userDiv.classList.toggle("is-offered", isOffered);
    userImg.src = item.Image;
    userName.textContent = item.Name;
    userPrice.textContent = item.Price;
    userStatus.className = "item-status";
    userStatus.textContent = isOffered && offeringUser ? "Réservé par " + offeringUser.Name : "";
    userLink.href = item.Link;
    userLink.text = "Aller vers le site";

    offerButton.textContent = isOwner ? "Ne plus offrir" : isOffered ? "Déjà offert" : "Offrir";
    offerButton.disabled = !selectedUser || (isOffered && !isOwner);
    offerButton.addEventListener("click", async () => {
        offerButton.disabled = true;
        try {
            await updateOffer(item);
        } catch (error) {
            console.error("Impossible de mettre à jour la réservation.", error);
            window.alert("La réservation n’a pas pu être mise à jour. Réessaie.");
            offerButton.disabled = false;
        }
    });

    userDiv.appendChild(userImg);
    userDiv.appendChild(userName);
    userDiv.appendChild(userPrice);
    userDiv.appendChild(userStatus);
    userDiv.appendChild(userLink);
    userDiv.appendChild(offerButton);

    sectionItem.appendChild(userDiv);
}

// Action Handlers

async function createUser() {
    let user = await userService.createUser(inputUser.value);
    const createdUser = user[0];
    users.push(createdUser);
    addOptionUser(createdUser);
    selectWhoami.value = createdUser.id;
    inputUser.value = "";
    updateListItem();
}

async function updateOffer(item) {
    const selectedUser = users.find(user => String(user.id) === selectWhoami.value);
    if (!selectedUser) {
        window.alert("Sélectionne ton prénom avant de réserver une idée cadeau.");
        return;
    }

    const userId = String(item.user_Id) === String(selectedUser.id) ? null : selectedUser.id;
    await itemService.updateItem(item.id, userId);
    item.user_Id = userId;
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
selectWhoami.addEventListener("change", updateListItem);
