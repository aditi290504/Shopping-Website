let formData = document.querySelector(".contact_form");

formData.addEventListener("submit" ,function(e) {
    e.preventDefault();

    const name = document.getElementById("Name").value;
    const email = document.getElementById("email").value;
    const number = document.getElementById("contact").value;
    const msg = document.getElementById("message").value;

    if(name == "" || email == "" || number == "" ){
        alert("Please Enter Proper Details...")
        let response = document.createElement("p");
        response.innerText = "Enter valid data";
        formData.appendChild(response); 
        return;
    }
    console.log(name,email,number,msg);
})