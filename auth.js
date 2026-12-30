const feedback=document.getElementById("feedback");
const name=document.getElementById("name")
const gmail=document.getElementById("email");
const phone=document.getElementById("phone");
const password=document.getElementById("password");
const confirmPassword=document.getElementById("confirmPassword");
const form=document.getElementById("registerForm");

form.addEventListener("submit",
    function(event){
        event.preventDefault();
            const name=document.getElementById("name").value;
            const gmail=document.getElementById("email").value;
            const phone=document.getElementById("phone").value;
            const password=document.getElementById("password").value;
            const confirmPassword=document.getElementById("confirmPassword").value;

            
            if(password!=confirmPassword)
                feedback.textContent="Password do not match";
                return;
            
}   

)