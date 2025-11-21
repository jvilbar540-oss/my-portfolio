function login(event) {
  event.preventDefault();


     let username=
  document.getElementById("username").value;
    
    let password =
   document.getElementById("password").value;
   
   
      if(username === "Jessie" && password === "1986") {

        localStorage.setItem("isLoggedIn","true");

        

        
           window.location.href = "index.html";
      } else {

        document.getElementById("message").textContent = "Invalid login";

        document.getElementById("message").style.color = "red";
      }
}

