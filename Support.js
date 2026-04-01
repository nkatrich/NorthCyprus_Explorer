 const diverror = document.querySelector(".diverror");
 const send = document.querySelector(".send");
 const newchat = document.querySelector(".newchat");

 send.addEventListener("click", function() {
    diverror.style.display = "block";
    diverror.style.animation = "1s newchat 1";
    newchat.style.display = "none";
 })