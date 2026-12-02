let progress = document.querySelector(".progress");
let present = document.querySelector("#present");

let count = 0;

let id = setInterval(function(){
   if(count <= 99){
      count++;
      progress.style.width = `${count}%`
      present.textContent = `${count}%`
   }else{
      document.querySelector("h2").textContent = "Completed"
      clearInterval(id)
   }
},5000 /100); 