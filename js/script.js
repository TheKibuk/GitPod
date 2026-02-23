document.addEventListener("DOMContentLoaded", function(){
    document.querySelector("#burger").addEventListener('click', () =>{
        document.querySelector("header").classList.toggle("open")
    })
})