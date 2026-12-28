document.querySelector("#start").addEventListener("click",()=>{
    const timer = document.querySelector("#timer").value ;
    sessionStorage.setItem("timer",timer);
    window.location.href = "index2.html" ;
})