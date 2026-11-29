// Immediately invoked function expression or IIFI for short

(function(){
    function Start(){
        console.log("App started...")        
    }
    window.addEventListener("load",Start)
})();