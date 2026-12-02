let count = document.querySelector("h1");
let decrease = document.querySelector(".a");
let reset = document.querySelector(".b");
let increase = document.querySelector(".c");

reset.addEventListener("click",function(){
    count.textContent = "0";
});

increase.addEventListener("click",function(){
    let value = Number(count.textContent);
    value = value+1;
    count.textContent = value; 
});

decrease.addEventListener("click",function(){  
    let value = Number(count.textContent);
           
    if(value > 0){
        value = value - 1;
        count.textContent = value;  
    }
});



