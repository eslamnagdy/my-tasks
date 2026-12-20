const tasks = [
  { title: "Learn Git", done: true },
  { title: "Publish the app", done: false },
];

function addTask(title) {
  tasks.push({ title, done: false });
}

function remaining() {
  return tasks.filter(t => !t.done).length;
}
