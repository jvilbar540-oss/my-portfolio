     // Attach event listener once //
    document.getElementById("orderForm").addEventListener("submit", function(event)
    {
    
      event.preventDefault();
    

        
        
         // Get form values //
        const name=
        document.getElementById("name").value;
        const contact=
        document.getElementById("contact").value;
        const address=
        document.getElementById("address").value;
        const product=
        document.getElementById("product").value;
        const quantity=
        document.getElementById("quantity").value;
        const payment=
        document.getElementById("payment").value;

        
        let transactionNumber =
        localStorage.getItem("transactionNumber");
        if (transactionNumber){
          transactionNumber = "TXN" + Date.now();

          localStorage.setItem("transactionNumber", transactionNumber);
        }
         
        localStorage.setItem("savedName", name);
        localStorage.setItem("savedContact",contact);
        localStorage.setItem("savedAddress",address);
        localStorage.setItem("savedProduct",product);
        localStorage.setItem("savedQuantity",quantity);


        // Show summary //
        document.getElementById("transactionNumber").innerText = transactionNumber;
        document.getElementById("summaryName").innerText = name;
        document.getElementById("summaryContact").innerText =  contact;
        document.getElementById("summaryAddress").innerText =  address;
        document.getElementById("summaryProduct").innerText = product;
        document.getElementById("summaryQuantity").innerText = quantity;
        document.getElementById("summaryPayment").innerText = payment;

         document.getElementById("orderSummary").style.display = "block";

        // Clear form after submit
         document.getElementById("orderForm").reset();  
      });

      window.onload = function() {
        const savedName =
        this.localStorage.getItem("savedName");
        const savedContact =
        this.localStorage.getItem("savedContact");
        const savedAddress =
        this.localStorage.getItem("savedAddress");
        const savedProduct =
        this.localStorage.getItem("savedProduct");
        const savedQuantity =
        this.localStorage.getItem("savedQuantity");
        const transactionNumber =
        this.localStorage.getItem("transactionNumber");
      };
       
        if (transactionNumber) {

          const transactionNumber = 'TXN-' + Math.floor(100000 + Math.random() * 900000);

          document.getElementById("transactionNumber").value = transactionNumber;
        }
         
        if (savedName || savedContact || savedAddress || savedProduct || savedQuantity){

          document.getElementById("summaryName").innerText = savedName || "";

          document.getElementById("summaryContact").innterText = savedContact || "";

          document.getElementById("summaryAddress").innerText = savedAddress || "";

          document.getElementById("summaryProduct").innerText = savedProduct || "";

          document.getElementById("summaryQuantity").innerText = savedQuantity || "";

          document.getElementById("orderSummary").style.display = "block";
        }
      

       
        

        
        
           

          
          
          
        


 
   

    

   


   


    

