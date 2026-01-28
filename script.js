// Drag and Drop und Klick-für-Verschiebung

// Drop-Zonen initialisieren
document.querySelectorAll('.task-list').forEach(list => {
  list.addEventListener('dragover', e => {
    e.preventDefault();
    list.classList.add('over');
  });
  list.addEventListener('dragleave', () => list.classList.remove('over'));
  list.addEventListener('drop', e => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    const task = document.getElementById(id);
    list.classList.remove('over');
    list.appendChild(task);
  });
});

// Erzeugt ein neues Task-Element
function createTaskElement(id, text) {
  const div = document.createElement('div');
  div.className = 'task';
  div.draggable = true;
  div.id = id;
  div.textContent = text;

  div.addEventListener('dragstart', e => {
    div.classList.add('dragging');
    e.dataTransfer.setData('text/plain', id);
  });
  div.addEventListener('dragend', () => {
    div.classList.remove('dragging');
  });
  div.addEventListener('click', () => {
    const parent = div.parentElement;
    const lists = ['todo', 'inprogress', 'done'];
    const current = lists.indexOf(parent.id);
    const next = (current + 1) % lists.length;
    document.getElementById(lists[next]).appendChild(div);
  });
  return div;
}

// Fügt eine neue Aufgabe hinzu
function addNewTask(text, status) {
  const id = 'task-' + Date.now();
  const taskEl = createTaskElement(id, text);
  document.getElementById(status).appendChild(taskEl);
}

// Event-Listener für den Hinzufügen-Button
const addBtn = document.getElementById('add-task-button');
addBtn.addEventListener('click', () => {
  const input = document.getElementById('new-task-input');
  const statusSelect = document.getElementById('new-task-status');
  const text = input.value.trim();
  const status = statusSelect.value;
  if (text) {
    addNewTask(text, status);
    input.value = '';
  }
});
