const task = [
  { id: 1, title: "Learn JavaScript", completed: false, priority: "high" },
  { id: 2, title: "Buy groceries", completed: false, priority: "low" },
  { id: 3, title: "Write report", completed: true, priority: "medium" },
];

function addTask(task, id, title, completed, priority) {
  task.push({ id: id, title: title, completed: completed, priority: priority });
}

function deleteTask(task, id) {
  for (let i = 0; i < task.length; i++) {
    if (task[i].id == id) {
      task.splice(i, 1);
      return;
    }
  }
  console.log("Task not found");
}

function completeTask(task, id) {
  for (let i = 0; i < task.length; i++) {
    if (task[i].id == id) {
      if (task[i].completed == false) {
        task[i].completed = true;
      }
      return;
    }
  }
  console.log("Task not found");
}

function editTask(task, id, title) {
  for (let i = 0; i < task.length; i++) {
    if (task[i].id == id) {
      task[i].title = title;
      return;
    }
  }
  console.log("Task not found");
}

function getCompletedTasks(task) {
  let completedList = [];
  for (let i = 0; i < task.length; i++) {
    if (task[i].completed == true) {
      completedList.push(task[i]);
    }
  }
  return completedList;
}

function getPendingTasks(task) {
  let pendingList = [];
  for (let i = 0; i < task.length; i++) {
    if (task[i].completed == false) {
      pendingList.push(task[i]);
    }
  }
  return pendingList;
}

function getTasksByPriority(task, priority) {
  let priorityList = [];
  for (let i = 0; i < task.length; i++) {
    if (task[i].priority == priority) {
      priorityList.push(task[i]);
    }
  }
  return priorityList;
}

function searchTasks(task, search) {
  let results = [];
  for (let i = 0; i < task.length; i++) {
    if (task[i].title.includes(search)) {
      results.push(task[i]);
    }
  }
  return results;
}

function sortTasksByPriority(tasks) {
  const order = { high: 1, medium: 2, low: 3 };
  tasks.sort((a, b) => order[a.priority] - order[b.priority]);
  return tasks;
}

// Tests
addTask(task, 4, "Call client", false, "high");
console.log(task);

completeTask(task, 2);
console.log(task);

editTask(task, 2, "Buy milk");
console.log(task);

console.log(getCompletedTasks(task));
console.log(getPendingTasks(task));
console.log(getTasksByPriority(task, "high"));
console.log(searchTasks(task, "Buy"));
console.log(sortTasksByPriority(task));

deleteTask(task, 99); // "Task not found"
editTask(task, 99, "Nothing"); // "Task not found"
