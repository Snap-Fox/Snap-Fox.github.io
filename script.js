/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

// prints "hi" in the browser's dev tools console
console.log("Hewwo! You found an easter egg UwU!");

function add(id, text){
            var s = document.getElementById(id);
            s.innerHTML = text;
            s.style = "display: inline;";
        }   
        setTimeout(function(){
        add("id1", "Hello")
      }, 1000);
