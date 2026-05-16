// NAVIGATION

function showScreen(id){

  document.getElementById('dashboard').style.display='none';

  document
    .querySelectorAll('.screen')
    .forEach(s=>s.classList.remove('active'));

  document
    .getElementById(id)
    .classList.add('active');

  if(
    id === 'palette-screen' &&
    document.getElementById('palette-grid').children.length === 0
  ){
    generatePalette();
  }
}

function goBack(){

  document.getElementById('dashboard').style.display='flex';

  document
    .querySelectorAll('.screen')
    .forEach(s=>s.classList.remove('active'));
}


let todos = [];

function addTodo(){

  const input =
    document.getElementById('todo-input');

  const text =
    input.value.trim();

  if(!text) return;

  todos.push({
    id:Date.now(),
    text:text,
    done:false
  });

  input.value='';

  renderTodos();
}

function toggleTodo(id){

  todos = todos.map(todo =>

    todo.id === id
      ? {...todo , done:!todo.done}
      : todo
  );

  renderTodos();
}

function deleteTodo(id){

  todos = todos.filter(
    todo => todo.id !== id
  );

  renderTodos();
}

function renderTodos(){

  const ul =
    document.getElementById('todo-list');

  ul.innerHTML = todos.map(todo => `

    <li class="${todo.done ? 'done' : ''}">

      <input
        type="checkbox"
        ${todo.done ? 'checked' : ''}
        onchange="toggleTodo(${todo.id})"
      >

      <span>${todo.text}</span>

      <button
        class="del-btn"
        onclick="deleteTodo(${todo.id})"
      >
        🗑
      </button>

    </li>

  `).join('');
}


function randomHex(){

  return '#'
    + Math.floor(Math.random()*0xffffff)
    .toString(16)
    .padStart(6,'0');
}

function generatePalette(){

  const grid =
    document.getElementById('palette-grid');

  grid.innerHTML='';

  for(let i=0;i<8;i++){

    const hex = randomHex();

    const card =
      document.createElement('div');

    card.className='color-card';

    card.innerHTML=`

      <div
        class="color-swatch"
        style="background:${hex}"
      ></div>

      <div class="color-info">
        ${hex.toUpperCase()}
      </div>

    `;

    card.onclick = () => copyColor(hex);

    grid.appendChild(card);
  }
}

function copyColor(hex){

  navigator.clipboard
    .writeText(hex)
    .catch(()=>{});

  const toast =
    document.getElementById('toast');

  toast.textContent =
    `تم نسخ ${hex}`;

  toast.classList.add('show');

  setTimeout(()=>{
    toast.classList.remove('show');
  },2000);
}



function openModal(){

  document
    .getElementById('modal-overlay')
    .classList.add('open');
}

function closeModal(){

  document
    .getElementById('modal-overlay')
    .classList.remove('open');
}

document
.getElementById('modal-overlay')
.addEventListener('click',function(e){

  if(e.target === this){
    closeModal();
  }

});