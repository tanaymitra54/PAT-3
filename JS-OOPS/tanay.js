document.getElementById("create").addEventListener("click",function () {
    event.preventDefault();
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    taskList.style.backgroundColor = "yellow";
    if(taskInput.value.trim() !== ""){
        const newTask = document.createElement("li");
        newTask.innerHTML = taskInput.value;//important line 
        taskList.appendChild(newTask);
        taskInput.value = "";
    }else{
        alert("Please enter a task!!");
    }
});

document.getElementById("delete").addEventListener("click",function () {
    event.preventDefault();
    const taskList = document.getElementById("taskList");
    if(taskList.lastChild){
        taskList.removeChild(taskList.lastChild);
    }else{
        alert("No tasks to delete");
    }

});

//calculator 
document.getElementById("calculate").addEventListener("click",function () {
    event.preventDefault();
    const first = document.getElementById("first");
    const second = document.getElementById("second");
    const sign = document.getElementById("sign");
    const ans = document.getElementById("answer1");
    if(sign.value == '+'){
        const result = Number(first.value) + Number(second.value) ;
        ans.innerHTML = result;
    }
    if(sign.value == '-'){
        const result = Number(first.value) - Number(second.value) ;
        ans.innerHTML = result;
    }

});

document.getElementById("eligible").addEventListener("click",function () {
    event.preventDefault();
    const age = prompt("enter ur age");
    if(age>=18){
        alert("U r eligible!!");
    }
    else{
        alert("U are not eligible");
    }
})

document.getElementById("calculate-total").addEventListener("click",function () {

    const rate = document.getElementById("rate-hour");
    const hours_work = document.getElementById("hours-work");
    const materials_cost = document.getElementById("materials-cost");
    if(rate === "" || hours_work === "" || materials_cost === ""){
        alert("Please fill in all the details");
    }
    const result = Number(rate.value) * Number(hours_work.value) + Number(materials_cost.value);
    total.innerHTML = `<p>${result}</p>;`
});

document.getElementById("temp_table").addEventListener("click",function () {
    let temps = [23,34,23,46,78,65,89,65,45];
    const temp = document.getElementById("temp_col");
    const cat = document.getElementById("cat_col");
    temp.innerHTML = "";
    for(let i =0; i<temps.length; i++){
        if(temps[i]>35){
            temp.innerHTML  += `<p>${temps[i]}</p>`;
            if(temps[i]<60){
                cat.innerHTML += `<p>${cold}</p>`;
            }
        }
    }
});

document.getElementById("BMI_calculate").addEventListener("click",function () {
    event.preventDefault();
    const weight = document.getElementById("weight");
    const height = document.getElementById("height");
    const display = document.getElementById("BMI_display");
    const gender = document.getElementById("gender");
    let result = 0;
    if(weight.value.trim() === "" ){
        alert("fill out the details first");
    }
    if(gender.value === 'male'){
         result = 703*Number(weight.value) / Number(height.value) * Number(height.value);
    }else{
         result = Number(weight.value) / Number(height.value) * Number(height.value);
    }
    //date month and time
    let current = new Date();
    let date = current.getDate();
    display.value = `${result} + ${date}`;//here we dont need to use innerHTML because it s nto a html area anymore here we have the etxt area now 
});

document.getElementById("change_text").addEventListener("click",function () {
    let name = document.getElementById("Tanay");
    name.innerHTML = `<p>Nitika</p>`;
});

document.getElementById("change_bg").addEventListener("click",function () {
    let name = document.getElementById("Tanay");
    name.style.backgroundColor = "yellow";
    name.style.color = "Red";
    name.style.font = "bold";
});





