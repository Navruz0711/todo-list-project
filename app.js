const input = document.querySelector(".todo-input");
const addBtn = document.querySelector(".add-btn");
const dateInput = document.querySelector(".date-input");
const todoList = document.querySelector(".todo-list");

function addTodo() {
  const qiymat = input.value.trim();
  const time = dateInput.value;
if (!qiymat || !time){
 return alert('Iltimos todoni nomi va vaqtni kiriting')
};

  const wrapper = document.createElement("div");
  wrapper.classList.add("wrapper");
  const newTodo = document.createElement("p");
  newTodo.textContent = qiymat;
  wrapper.addEventListener("click", () => {
    wrapper.classList.toggle("completed");
  });
  const timeSpan = document.createElement("span");
  timeSpan.classList.add("time");
  timeSpan.textContent = time;
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.textContent = "Delete";
  wrapper.appendChild(newTodo);
  wrapper.appendChild(timeSpan);
  wrapper.appendChild(deleteBtn);
  todoList.appendChild(wrapper);
  deleteBtn.addEventListener("click", () => {
    wrapper.remove();
  });
  input.value = "";
  dateInput.value = "";
}
addBtn.addEventListener("click",addTodo);
input.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'){
        addTodo()
    }
})
