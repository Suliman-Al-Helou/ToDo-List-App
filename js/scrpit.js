// عناصر الإدخال والأزرار
let theInput = document.querySelector(".add-task input");
let theAddButton = document.querySelector(".add-task .plus");

// عناصر الحاوية والإحصائيات
let taskscontainer = document.querySelector(".tasks-content ");
let noTaskMsg = document.querySelector(".no-tasks-message");
let tasksCount = document.querySelector(".tasks-count span");
let tasksCompled = document.querySelector(".tasks-completed span");

// عند تحميل الصفحة يتم التركيز على خانة الإدخال
window.onload = function () {
  theInput.focus();
};
theInput.onclick = function () {
  theInput.removeAttribute("placeholder");
};
// زر حذف جميع المهام
let delAllBox = document.createElement("button");
delAllBox.className = "del-all-box";
delAllBox.textContent = "Delete All";
delAllBox.style.cssText =
  "background-color:#8B0000; color:#fff; padding:10px 15px;border-radius:5px;border:none; Font-weight:bold; margin-bottom:10px; ";
taskscontainer.appendChild(delAllBox);

// حدث عند الضغط على زر حذف جميع المهام
delAllBox.onclick = function () {
  customAlert("Are you sure?");
};

// زر إنهاء جميع المهام
let fenAllBox = document.createElement("button");
fenAllBox.className = "fen-all-box";
fenAllBox.textContent = "Finshe All";
fenAllBox.style.cssText =
  "background-color:#49796B; color:#fff; padding:10px 15px;border-radius:5px;border:none; Font-weight:bold; margin-bottom:10px;  ";
taskscontainer.appendChild(fenAllBox);

// حدث عند الضغط على زر إنهاء جميع المهام
fenAllBox.onclick = function () {
  let allTasks = taskscontainer.querySelectorAll(".task-box");
  allTasks.forEach((task) => {
    task.classList.add("finished");
    updateStats();
  });
};

// تجميع الأزرار في div واحد
let divButton = document.createElement("div");
divButton.style.cssText = "display:flex;justify-content: space-between";
divButton.appendChild(delAllBox);
divButton.appendChild(fenAllBox);

// إضافة مهمة جديدة
theAddButton.onclick = function () {
  if (theInput.value === "") {
    // رسالة تنبيه عند محاولة إضافة مهمة فارغة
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
    // التحقق من وجود المهمة مسبقاً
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
      // رسالة تنبيه عند تكرار المهمة
      let sweetalertE = document.createElement("div");
      sweetalertE.setAttribute("class", "sweetalertE");
      sweetalertE.textContent = "This Task Already Exists!";
      document.body.appendChild(sweetalertE);

      sweetalertE.style.cssText =
        "background-color:#DC143C;color:#fff; font-size:30px ;text-align: center;line-height:200px; width:400px; height:200px ; border-radius:10px; position:absolute; top:50%; left:50%; transform:translate(-50%,-50% ); z-index:100";

      setTimeout(() => sweetalertE.remove(), 2000);
    } else {
      // إضافة المهمة الجديدة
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
      divButton.style.display = "flex";
    }
  }
};

// أحداث عامة للنقر على العناصر
document.addEventListener("click", function (e) {
  // حذف مهمة واحدة

  if (e.target.classList.contains("delete")) {
    e.target.parentNode.remove();
    if (taskscontainer.querySelectorAll(".task-box").length == 0) {
      createNoTasks();
    }
    updateStats();
  }

  // إنهاء أو إعادة تفعيل مهمة
  if (e.target.classList.contains("task-box")) {
    e.target.classList.toggle("finished");
    updateStats();
  }
});

// دالة تحديث الإحصائيات (عدد المهام وعدد المنتهية)
function updateStats() {
  let allTask = document.querySelectorAll(".task-box");
  let fenAll = document.querySelectorAll(".task-box.finished");
  tasksCount.textContent = allTask.length;
  tasksCompled.textContent = fenAll.length;
}

// دالة إنشاء رسالة "لا توجد مهام"
function createNoTasks() {
  if (!taskscontainer.querySelector(".no-tasks-message")) {
    let msgSpan = document.createElement("span");
    let msgText = document.createTextNode("No Tasks To Show");
    msgSpan.appendChild(msgText);
    msgSpan.className = "no-tasks-message";
    taskscontainer.appendChild(msgSpan);
  }
}

// استدعاء أولي لإنشاء رسالة "لا توجد مهام"
createNoTasks();

function customAlert(message) {
  // Create overlay
  let overlay = document.createElement("div");
  overlay.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(0,0,0,0.5);
    display: flex; align-items: center; justify-content: center;
    z-index: 9999;
  `;

  // Create alert box
  let box = document.createElement("div");
  box.style.cssText = `
    background: linear-gradient(135deg, #6a11cb, #2575fc);
    color: #fff;
    padding: 25px 40px;
    border-radius: 12px;
    font-size: 20px;
    font-family: Arial, sans-serif;
    text-align: center;
    box-shadow: 0 8px 20px rgba(0,0,0,0.3);
    transform: scale(0.8);
    opacity: 0;
    transition: all 0.3s ease;
  `;
  box.textContent = message;

  // Close button
  let closeBtn = document.createElement("button");
  closeBtn.textContent = "OK";
  closeBtn.style.cssText = `
    margin-top: 20px;
    margin-left:10px;
    padding: 10px 20px;
    background: #ff6a00;
    border: none;
    border-radius: 8px;
    color: #fff;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.3s ease;
  `;
  closeBtn.onmouseover = () => (closeBtn.style.background = "#ff4500");
  closeBtn.onmouseout = () => (closeBtn.style.background = "#ff6a00");

  closeBtn.onclick = function () {
    overlay.remove();
    taskscontainer
      .querySelectorAll(".task-box")
      .forEach((task) => task.remove());
    if (taskscontainer.querySelectorAll(".task-box").length === 0) {
      createNoTasks();
      divButton.style.display = "none";
    }
  };

  box.appendChild(closeBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  // Animate popup
  setTimeout(() => {
    box.style.transform = "scale(1)";
    box.style.opacity = "1";
  }, 50);
}
