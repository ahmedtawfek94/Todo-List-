// Decleration......
let todoBtn = document.getElementById('todo-btn')
let todoInput = document.getElementById('todo-input')
let todoList = document.querySelector('.todo-list')
// Functions....
todoBtn.addEventListener('click',(e)=>{
    e.preventDefault();// to prevent form from submit..
    // create li 
    const todoLi = document.createElement('li')
    todoLi.classList.add('todo')
    // create div
    const tododiv = document.createElement('div')
    tododiv.classList.add('todo-item')
    // add input value to div
    tododiv.innerText = todoInput.value
    // create button complete
    const completeBtn = document.createElement('button')
    completeBtn.classList.add("complete-btn")
    completeBtn.innerHTML = '<i class="fa fa-check"></i>'
    // create button trash
    const trashBtn=document.createElement('button');
    trashBtn.classList.add('trash-btn')
    trashBtn.innerHTML='<i class="fa fa-trash"></i>'
    // add button 1 + button 2 + div --> li
    todoLi.appendChild(tododiv)
    todoLi.appendChild(completeBtn)
    todoLi.appendChild(trashBtn)
    // add li --> ul
    todoList.appendChild(todoLi)
    // remove input value
    todoInput.value=""
})
todoList.addEventListener('click',(e)=>{
    const item = e.target
    if(item.classList[0] === 'complete-btn'){
        const todo = item.parentElement
        todo.classList.toggle('completed')
    } else if (item.classList[0]==='trash-btn'){
        const todo = item.parentElement
        todo.classList.toggle('fall')
        todo.addEventListener('transitionend',()=>{
            todo.remove()
        })
    }
})