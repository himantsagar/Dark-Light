const body=document.body;
const toggleBtn=document.getElementById("toggleBtn");

//even Listener
toggleBtn.addEventListener("click",()=>{
  body.classList.toggle("dark-mode");
  body.classList.toggle("light-mode");


  if(body.classList.contains("dark-mode")){
    toggleBtn.textContent = "Switch to Light Mode ☀";
  }else{
    toggleBtn.textContent = "Switch to Dark Mode 🌙";
  }
    
})