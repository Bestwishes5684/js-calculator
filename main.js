let display = document.querySelector(".display");
let buttons = Array.from(document.querySelectorAll(".button"));
let shouldClearDisplay = false;


buttons.map((button) => {
    button.addEventListener("click", (e) => {
          if (shouldClearDisplay && e.target.innerText !== "=") {
            if (!isNaN(e.target.innerText) || e.target.innerText === ".") {
                display.innerText = e.target.innerText;
                shouldClearDisplay = false;
            } else {
            
                display.innerText += e.target.innerText;
                shouldClearDisplay = false;
            }
            return; 
        }
        switch(e.target.innerText) {
            case "AC":
            display.innerText="0";
             shouldClearDisplay = false;
            break;
            case "=":
                try{
                   display.innerText=eval(display.innerText);
                     shouldClearDisplay = true;
                                
                }
                catch (e){
                    display.innerText="Error!";
                      shouldClearDisplay = true; 
                       shouldClearDisplay = true;
                }
     
                
            break;
            case "+/-":
                display.innerText="-";
                break;
            case "%":
                let passedText = display.innerText+"/100";
                display.innerText=eval(passedText); 
                shouldClearDisplay = true;
                break;
            default:
                if(display.innerText == "0" && e.target.innerText !== ".") {
                    display.innerText = e.target.innerText;
                  
                } else {  
                    display.innerText += e.target.innerText;
                }
                  
        }
       
    })
});

