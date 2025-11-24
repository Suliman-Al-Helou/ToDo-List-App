let theInput = document.querySelector(".add-task input");
let theAddButton = document.querySelector(".add-task .plus");

let taskscontainer = document.querySelector(".tasks-content ");

let noTaskMsg = document.querySelector(".no-tasks-message");

let tasksCount = document.querySelector(".tasks-count span");
let tasksCompled = document.querySelector(".tasks-completed span");

window.onload = function () {
  theInput.focus();
};
// Delete All Box
let delAllBox = document.createElement("button");
delAllBox.className = "del-all-box";
delAllBox.textContent = "Delete All";
delAllBox.style.cssText =
  "background-color:#8B0000; color:#fff; padding:10px 15px;border-radius:5px;border:none; Font-weight:bold; margin-bottom:10px; ";
taskscontainer.appendChild(delAllBox);
delAllBox.onclick = function () {
  taskscontainer.querySelectorAll(".task-box").forEach((task) => task.remove());
  if (taskscontainer.querySelectorAll(".task-box").length === 0) {
    createNoTasks();
  }
};

// finished All Box
let fenAllBox = document.createElement("button");
fenAllBox.className = "fen-all-box";
fenAllBox.textContent = "Finshe All";
fenAllBox.style.cssText =
  "background-color:#49796B; color:#fff; padding:10px 15px;border-radius:5px;border:none; Font-weight:bold; margin-bottom:10px;  ";
taskscontainer.appendChild(fenAllBox);
fenAllBox.onclick = function () {
  let allTasks = taskscontainer.querySelectorAll(".task-box");
  allTasks.forEach((task) => {
    task.classList.add("finished");
    updateStats();
  });
};
// Create Button Delete And Finshid
let divButton = document.createElement("div");
divButton.style.cssText = "display:flex;justify-content: space-between";
divButton.appendChild(delAllBox);
divButton.appendChild(fenAllBox);

// Adding Tasks

theAddButton.onclick = function () {
  if (theInput.value === "") {
    let sweetalert = document.createElement("div");
    sweetalert.setAttribute("class", "sweetalert");
    sweetalert.textContent = "Pleas Try Again";
    let close = document.createElement("i");
    close.setAttribute("class", "fa-solid fa-xmark");
    sweetalert.appendChild(close);
    close.style.cssText =
      "color:#fff; font-size:30px; position:absolute; top:10px; right:10px ";
    document.body.appendChild(sweetalert);

    sweetalert.style.cssText =
      "background-color:#008B8B;color:#fff; font-size:50px ;text-align: center;line-height:350px; width:400px; height:350px ; border-radius:10px; position:absolute; top:50%; left:50%; transform:translate(-50%,-50% ); z-index:100";
    close.onclick = function () {
      sweetalert.remove();
    };
  } else {
    let taskContant = document.querySelector(".tasks-content");

    let tasks = document.querySelectorAll(".task-box");
    let isExist = false;
    tasks.forEach(function (task) {
      if (
        task.firstChild.textContent.trim().toLowerCase() ==
        theInput.value.trim().toLowerCase()
      ) {
        isExist = true;
      }
    });
    if (isExist) {
      let sweetalertE = document.createElement("div");
      sweetalertE.setAttribute("class", "sweetalertE");
      sweetalertE.textContent = "This Task Already Exists!";
      document.body.appendChild(sweetalertE);
      sweetalertE.style.cssText =
        "background-color:#DC143C;color:#fff; font-size:30px ;text-align: center;line-height:200px; width:400px; height:200px ; border-radius:10px; position:absolute; top:50%; left:50%; transform:translate(-50%,-50% ); z-index:100";
      setTimeout(() => sweetalertE.remove(), 2000);
    } else {
      let oldMsg = taskscontainer.querySelector(".no-tasks-message");
      if (oldMsg) {
        oldMsg.remove();
        taskscontainer.prepend(divButton);
      } 
      let taskBox = document.createElement("span");
      taskBox.setAttribute("class", "task-box");
      taskBox.textContent = theInput.value;
      taskContant.appendChild(taskBox);
      let delButton = document.createElement("span");
      delButton.setAttribute("class", "delete");
      delButton.textContent = "Delete";
      taskBox.appendChild(delButton);
      theInput.value = "";

      theInput.focus();
      updateStats();
    }
  }
};
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentNode.remove();
    if (taskscontainer.querySelectorAll(".task-box").length == 0) {
      createNoTasks();
    }
    updateStats();
  }
  if (e.target.classList.contains("task-box")) {
    e.target.classList.toggle("finished");
    updateStats();
  }
});

function updateStats() {
  let allTask = document.querySelectorAll(".task-box");
  let fenAll = document.querySelectorAll(".task-box.finished");
  tasksCount.textContent = allTask.length;
  tasksCompled.textContent = fenAll.length;
}

function createNoTasks() {
  if (!taskscontainer.querySelector(".no-tasks-message")) {
    let msgSpan = document.createElement("span");
    let msgText = document.createTextNode("No Tasks To Show");
    msgSpan.appendChild(msgText);
    msgSpan.className = "no-tasks-message";
    taskscontainer.appendChild(msgSpan);
  }
}
createNoTasks();
