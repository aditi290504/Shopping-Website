let formData = document.querySelector("contact_form");

formData.addEventListener("submit" ,(event) =>{
    event.preventDefault();

    const name = document.getElementById("Name");
    console.log(name);
})