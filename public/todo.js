'use strict';

const input = document.querySelector('#newToDo');
const list = document.querySelector('#todo-list');
const panel = document.querySelector('.list');
const toggle = document.querySelector('#sdi');

function track(event) {
  // Keep analytics event names without sending the user's task text.
  (window.dataLayer ||= []).push({ event });
}

input.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  const item = document.createElement('li');
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'remove-task';
  remove.setAttribute('aria-label', 'Delete task');
  remove.textContent = '×';
  item.append(remove, document.createTextNode(value));
  list.append(item);
  input.value = '';
  track('Added Event');
});

list.addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (!item || item.parentElement !== list) return;
  if (event.target.closest('.remove-task')) {
    item.remove();
    track('destroyed');
  } else {
    item.classList.toggle('completed');
  }
});

toggle.addEventListener('click', () => {
  panel.hidden = !panel.hidden;
  toggle.setAttribute('aria-expanded', String(!panel.hidden));
});
