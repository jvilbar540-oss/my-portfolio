


document.getElementById("loginForm").addEventListener("submit",login);

function login(event){
    event.preventDefault();

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;
     
    if (username === "Jessie" && password === "1234"){


       localStorage.setItem("loggedIn","true");

        document.getElementById("loginPopup").style.display = "none";

        document.getElementById("mainContent").classList.remove("hidden");

         
} else {

       alert("Invalid username or password");
    
   }

}



     
            
        

    
      
      
      

            
        
    


    
    
