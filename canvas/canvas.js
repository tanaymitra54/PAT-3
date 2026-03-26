document.getElementById("calculate_age").addEventListener("click",function () {
    const tableBody =  document.getElementById("table_body");
    const ageArea = document.getElementById("age_area");
    const age = Number(ageArea.value);

    const newRow = document.createElement("tr");
    const adult = document.createElement("td");
    const kid = document.createElement("td");

    if(age >= 18){
        adult.innerHTML = age;
        kid.innerHTML = "";
    }else{
        adult.innerHTML = "";
        kid.innerHTML = age;
    }
    newRow.appendChild(adult);
    newRow.appendChild(kid);
    tableBody.appendChild(newRow);
});

document.getElementById("count").addEventListener("click",function () {
    const tableBody = document.getElementById("table_body");
    const display = document.getElementById("count_display");
    
    let adultCount = 0;
    let kidsCount = 0;

    for(let row of tableBody.children){
        if(row.children[0].innerHTML !== ""){
            adultCount++;
        }else{
            kidsCount++;
        }
    }
    
    display.innerHTML = `<p>Number of adults are:${adultCount}, Number of kids are: ${kidsCount}</p>`;
})