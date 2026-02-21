let arr = ["i want to eat  lunch @1pm","i want to attend classes @2pm","i want to see movie @9pm"]
function display(){
    let temp ="";

    for(let idx in arr){
        temp += `<tr><td>${arr[idx]}</td>
                        <td><button onclick="deleteTask(${idx});">Delete</button></td>
                        <td><button onclick="editTask(${idx});">edit</button></td>
                    </tr>`
    }
    let table = `<table border="1px" width="90%">${temp}</table>`
    console.log(table);
    let addElem = document.getElementById("displayhere");
    addElem.innerHTML = table;

}
display();

function deleteTask(idx){
    let inp = confirm("want to delete this task");
    if(inp == false){
        return;
    }
    arr.splice(idx,1);
    display();
}

function editTask(idx){
    let newText = prompt("enter task",arr[idx]);
    if(newText == null){
        return;
    }
    arr[idx] = newText;
    display();
}

function addTask(){
    let textBoxElem = document.getElementById("textbox");
    let task = textBoxElem.value;
    if(task == ""){
        return;
    }
    arr.push(task);
    display();
    textBoxElem.value="";

}
