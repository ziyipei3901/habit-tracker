const addBtn = document.getElementById("addBtn");
const habitList = document.getElementById("habitList");

// 1. 创建习惯卡片
function createHabit(name, completed = false) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "habit-name";
    span.textContent = name;
    const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.className = "habit-check";
checkbox.checked = completed;

const label = document.createElement("label");
label.className = "habit-label";

label.appendChild(checkbox);
label.appendChild(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    const editBtn = document.createElement("button");
editBtn.className = "edit-btn";
editBtn.textContent = "Edit";

editBtn.addEventListener("click", function (event) {
    event.stopPropagation();

    const newName = prompt("Edit habit:", span.textContent);

    if (newName && newName.trim() !== "") {
        span.textContent = newName.trim();
        saveHabits();
    }
});

    if (completed) {
        li.classList.add("completed");
    }

    deleteBtn.addEventListener("click", function (event) {
        event.stopPropagation();

        if (confirm("Delete this habit?")) {
            li.remove();
            updateProgress();
            saveHabits();
        }
    });

   const actions = document.createElement("div");
actions.className = "habit-actions";

actions.appendChild(editBtn);
actions.appendChild(deleteBtn);

li.appendChild(label);
li.appendChild(actions);

habitList.appendChild(li);
}

// 2. 添加习惯
addBtn.addEventListener("click", function () {
    const habit = prompt("Enter a new habit:");

    if (habit && habit.trim() !== "") {
        createHabit(habit.trim());
        updateProgress();
        saveHabits();
    }
});

// 3. 切换完成状态
habitList.addEventListener("change", function (event) {
    if (event.target.classList.contains("habit-check")) {
        const li = event.target.closest("li");

        li.classList.toggle("completed", event.target.checked);

        updateProgress();
        saveHabits();
    }
});

// 4. 更新进度
function updateProgress() {
    const total = habitList.querySelectorAll("li").length;
    const completed = habitList.querySelectorAll(".completed").length;

    document.getElementById("progressText").textContent =
        completed + " / " + total + " completed";

    const progress = document.getElementById("habitProgress");
    progress.max = total || 1;
    progress.value = completed;
}

// 5. 保存数据
function saveHabits() {
    const habits = [];

    habitList.querySelectorAll("li").forEach(function (li) {
        habits.push({
            name: li.querySelector(".habit-name").textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("habits", JSON.stringify(habits));
}

// 6. 读取数据
function loadHabits() {
    const saved = localStorage.getItem("habits");

    let habits;

    if (saved === null) {
        habits = [
            { name: "Read for 20 minutes", completed: false },
            { name: "Learn English", completed: false },
            { name: "Practice coding", completed: false }
        ];
    } else {
        habits = JSON.parse(saved);
    }

    habitList.innerHTML = "";

    habits.forEach(function (habit) {
        createHabit(habit.name, habit.completed);
    });
}

// 7. 每日重置
function resetForNewDay() {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem("lastDate");

    if (lastDate !== null && lastDate !== today) {
        habitList.querySelectorAll(".completed").forEach(function (li) {
            li.classList.remove("completed");
            li.querySelector(".habit-check").checked = false;
        });

        saveHabits();
    }

    localStorage.setItem("lastDate", today);
}

// 8. 初始化
loadHabits();
resetForNewDay();
updateProgress();

document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });