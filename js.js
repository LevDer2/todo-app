// * LocalStorage

// * Element!
const button = document.querySelector(".button");
const input = document.querySelector("#input-box");
const list = document.querySelector("#list-container");
const header = document.querySelector(".header");
const deleteAll = document.querySelector(".delete-all");
const completeAll = document.querySelector(".complete-all");

// * For adding what we write in input to our list
button.addEventListener("click", () => {
  if (input.value === "") {
    // * If there is nothing in input we will use alert
    alert("Write something!");
  } else {
    // * else we will ading our text to our list
    const task = document.createElement("li"); // * Create a li
    task.innerHTML = `${input.value}<button class="batton">Rename</button><span>x</span>`; // * In our new li put the text from input
    list.appendChild(task);
    input.value = "";
    saveStorage();
  }
});

// * For del or rename a li
list.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    // * if we click to LI we will make text-decoration: line-through;
    event.target.classList.toggle("checked");
  } else if (event.target.tagName === "SPAN") {
    // * if we click to button we will del the task
    const confir = confirm(`Are you sure to delete message?`);
    if (confir) {
      event.target.parentElement.remove();
      saveStorage();
    }
  } else if (event.target.tagName === "BUTTON") {
    // * if we click to span we will rename our task
    const li = event.target.closest("li");
    const rename = prompt(`Rename this text "${li.firstChild.textContent}"`);
    if (rename) {
      const li = event.target.closest("li");
      li.firstChild.textContent = rename;
      saveStorage();
    }
  }
});

// * button for complete all tasks
completeAll.addEventListener("click", (event) => {
  const confir = confirm(
    "If you press Ok it will complete all your tasks. Are you sure to complete you all tasks?"
  );
  if (confir) {
    const l = document.querySelectorAll("li");
    console.log(l);
    l.forEach((item) => {
      item.classList.toggle("checked");
    });
  }
});

// * button for delete all tasks
deleteAll.addEventListener("click", () => {
  const agree = confirm(
    "If you press ok we will delete all tasks!!! Are you sure?"
  );
  if (agree) {
    list.textContent = "";
    saveStorage();
  }
});

// * Local Storage!

function saveStorage() {
  localStorage.setItem("todo", list.innerHTML);
}

function loadStorage() {
  const underList = localStorage.getItem("todo");
  list.innerHTML = underList;
}

document.addEventListener("DOMContentLoaded", loadStorage);

// ! The end!
