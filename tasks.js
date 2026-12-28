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

function render() {
  document.querySelector("#list").innerHTML =
    tasks.map(t => `<li>${t.title}</li>`).join("");
}
if (typeof document !== "undefined") render();

if (typeof module !== "undefined") {
  module.exports = { addTask, remaining };
}
