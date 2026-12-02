let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click",function(){

  if(inp.value.trim() === ""){
    alert("please enter a text!");
    return;
  }
    
    let li = document.createElement("li");
    li.textContent = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "delete"
    li.appendChild(delBtn);

    delBtn.addEventListener("click",function(){
      li.remove();
    });

   li.addEventListener("click",function(){
     li.classList.toggle("completed");
   })

    ul.appendChild(li);
    inp.value = "";

})

inp.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        btn.click();
    }
});
 