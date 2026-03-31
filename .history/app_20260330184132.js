let formData = document.querySelector(".contact_form");

formData.addEventListener("submit" ,function(e) {
    e.preventDefault();

    const name = document.getElementById("Name").value;
    const email = document.getElementById("email").value;
    const number = document.getElementById("number").value;
    const msg = document.getElementById("message").value;
    console.log(name,email,number,msg);
})