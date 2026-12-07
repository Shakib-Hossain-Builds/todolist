
function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    li.textContent = taskText;

    li.addEventListener("click", function() {

        li.classList.toggle("completed");

    });

    const delbtn = document.createElement("button");

    delbtn.textContent = "X";

    delbtn.className = "delete-btn";

    delbtn.onclick = function(event) {

        event.stopPropagation();

        li.remove();

    };

    li.appendChild(delbtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

}
