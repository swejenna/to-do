window.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() {
   // TODO: Complete the function
   let addBtn = document.querySelector("#add-btn");
   let textBox = document.querySelector("#new-task");

   addBtn.addEventListener("click", addBtnClick);

   textBox.addEventListener("keyup", event => {
      if (event.key == "Enter"){
         addBtnClick();
      }
   });
   
}

function addBtnClick() {
   // TODO: Complete the function
   let textBox = document.querySelector("#new-task");

   if (textBox.value != ""){
      addTask(textBox.value);
   }

   textBox.value = "";
   textBox.focus();
}

function addTask(task) {
   // TODO: Complete the function
   let olElement = document.querySelector("ol");
   let liElement = document.createElement("li");
   liElement.innerHTML = `<span class="task-text">${task}</span><button class="done-btn">&#10006;</button>`;

   olElement.appendChild(liElement);

   const doneBtns = document.querySelectorAll(".done-btn");
   const lastBtn = doneBtns[doneBtns.length - 1];

   lastBtn.addEventListener("click", removeTask);


}

function removeTask(event) {
   // TODO: Complete the function
   let olElement = document.querySelector("ol");
   let eventsParent = event.target.parentNode;

   olElement.removeChild(eventsParent);
   
    
}
