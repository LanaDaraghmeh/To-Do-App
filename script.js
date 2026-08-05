// ===========================
const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const template = document.getElementById("taskTemplate");

const filters = document.querySelectorAll(".filter");

const darkModeBtn = document.getElementById("darkModeBtn");

const totalTasks = document.getElementById("totalTasks");

const completedTasks = document.getElementById("completedTasks");

const pendingTasks = document.getElementById("pendingTasks");

const progressFill = document.getElementById("progressFill");

const progressText = document.getElementById("progressText");

let tasks = [];

let currentFilter = "all";

window.onload = () => {

    const savedTasks = localStorage.getItem("tasks");

    if(savedTasks){

        tasks = JSON.parse(savedTasks);

    }


    const savedMode = localStorage.getItem("darkMode");


    if(savedMode === "enabled"){

        document.body.classList.add("dark");

        darkModeBtn.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;

    }


    renderTasks();

};


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress",(e)=>{


    if(e.key === "Enter"){

        addTask();

    }


});



function addTask(){


    const title = taskInput.value.trim();


    if(title === ""){

        alert("Please enter a task");

        return;

    }



    const task = {


        id: Date.now(),


        title:title,


        completed:false,


        date:new Date().toLocaleString()

    };



    tasks.push(task);



    saveTasks();



    renderTasks();



    taskInput.value="";


}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


function renderTasks(){


    taskList.innerHTML="";



    let filteredTasks = tasks;



    if(currentFilter === "completed"){


        filteredTasks =
        tasks.filter(task=>task.completed);


    }



    if(currentFilter === "pending"){


        filteredTasks =
        tasks.filter(task=>!task.completed);


    }



    if(filteredTasks.length === 0){


        taskList.innerHTML = `

        <div class="empty">

            <i class="fa-solid fa-heart"></i>

            <br>

            No tasks found 🌸

        </div>

        `;


    }



    filteredTasks.forEach(task=>{


        createTaskElement(task);


    });



    updateStats();


}

function createTaskElement(task){


    const clone = template.content.cloneNode(true);


    const taskBox = clone.querySelector(".task");


    const title = clone.querySelector(".taskTitle");

    const date = clone.querySelector(".taskDate");

    const checkbox = clone.querySelector(".completeCheck");

    const editBtn = clone.querySelector(".editBtn");

    const deleteBtn = clone.querySelector(".deleteBtn");



    title.textContent = task.title;


    date.textContent = task.date;



    checkbox.checked = task.completed;



    if(task.completed){

        taskBox.classList.add("completed");

    }

    checkbox.addEventListener("change",()=>{


        task.completed = checkbox.checked;


        saveTasks();


        renderTasks();


    });

    deleteBtn.addEventListener("click",()=>{


        taskBox.classList.add("remove");



        setTimeout(()=>{


            tasks = tasks.filter(
                item=>item.id !== task.id
            );


            saveTasks();


            renderTasks();


        },350);



    });

    editBtn.addEventListener("click",()=>{


        const newTitle = prompt(
            "Edit your task:",
            task.title
        );



        if(newTitle !== null && newTitle.trim() !== ""){


            task.title = newTitle.trim();


            saveTasks();


            renderTasks();


        }


    });



    taskList.appendChild(clone);


}

function updateStats(){



    const total = tasks.length;



    const completed =
    tasks.filter(
        task=>task.completed
    ).length;



    const pending =
    total - completed;



    totalTasks.textContent = total;


    completedTasks.textContent = completed;


    pendingTasks.textContent = pending;



    let progress = 0;



    if(total > 0){


        progress =
        Math.round(
            (completed / total) * 100
        );


    }



    progressFill.style.width =
    progress + "%";



    progressText.textContent =
    progress + "%";



}

filters.forEach(button=>{


    button.addEventListener("click",()=>{


        filters.forEach(btn=>{

            btn.classList.remove("active");

        });



        button.classList.add("active");



        currentFilter =
        button.dataset.filter;



        renderTasks();


    });


});


darkModeBtn.addEventListener(
"click",
()=>{


    document.body.classList.toggle("dark");



    const isDark =
    document.body.classList.contains("dark");



    if(isDark){


        localStorage.setItem(
            "darkMode",
            "enabled"
        );


        darkModeBtn.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;


    }

    else{


        localStorage.setItem(
            "darkMode",
            "disabled"
        );


        darkModeBtn.innerHTML =
        `<i class="fa-solid fa-moon"></i>`;


    }

});
updateStats();