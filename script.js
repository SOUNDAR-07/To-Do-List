const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const popup = document.getElementById("popup");

function showPopup(){
    popup.style.display = "flex";
}

function closePopup(){
    popup.style.display = "none";
}
inputBox.addEventListener("keyup", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask(){
    if(inputBox.value.trim() == ''){
        showPopup();
        return;
    }
    else{
        let li = document.createElement("li");
        li.textContent = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = ""; 
    saveData();
}

listContainer.addEventListener("click", function(e){

    if(e.target.tagName === "LI"){

        if (e.detail === 2) {
            let currentText = e.target.firstChild.textContent;

            let input = document.createElement("input");
            input.type = "text";
            input.value = currentText;

            e.target.firstChild.remove();
            e.target.prepend(input);
            input.focus();

            input.addEventListener("keyup", function(event){
                if(event.key === "Enter"){
                    let newText = input.value;
                    input.remove();
                    e.target.prepend(document.createTextNode(newText));
                    saveData();
                }
            });
        }
        else{
            e.target.classList.toggle("checked");
            saveData();
        }
    }

    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }

}, false);

function showTask(){
    let savedData = localStorage.getItem("data");
    if(savedData){
        listContainer.innerHTML = savedData;
    }
    let allTasks = document.querySelectorAll("#list-container li");

    allTasks.forEach(function(task){
        if(!task.querySelector("span")){
            let span = document.createElement("span");
            span.innerHTML = "\u00d7";
            task.appendChild(span);
        }
    });
}
showTask();