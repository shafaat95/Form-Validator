let nameErorr = document.querySelector("#name-error");
let phoneErorr = document.querySelector("#phone-error");
let emailErorr = document.querySelector("#email-error");
let msgErorr = document.querySelector("#msg-error");
let btnErorr = document.querySelector("#btn-error");

function validateName(){
    const nama = document.querySelector("#contact-name").value;
    if(nama.length = 0){
        nameErorr.innerText = "Name is required";
        return false;
    }
    if(!nama.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
        nameErorr.innerText = 'Write full name';
        return false;
    }
    nameErorr.innerHTML = '<i class="fa-regular fa-circle-check"></i>';
    return true;
}

function validatePhone(){
    const phoneNo = document.querySelector("#contact-phone").value;
    if(phoneNo.length = 0){
        phoneErorr.innerText = "Phone No is required";
        return false;
    }
    if(phoneNo.length !== 11){
        phoneErorr.innerText = "Phone No should be 11 digits";
        return false;
    }
    if(!phoneNo.match(/^[0-9]{11}$/)){
        phoneErorr.innerText = 'Only digits';
        return false;
    }
    phoneErorr.innerHTML = '<i class="fa-regular fa-circle-check"></i>';
    return true;
}

function validateEmail(){
    const email = document.querySelector("#contact-email").value;
    if(email.length = 0){
        emailErorr.innerText = "Email is required";
        return false;
    }
    if(!email.match(/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailErorr.innerText = 'Invalid Email';
        return false;
    }
    emailErorr.innerHTML = '<i class="fa-regular fa-circle-check"></i>';
    return true;
}

function validateMessage(){
    const msg = document.querySelector("#contact-msg").value;
    let required = 30;
    let left = required - msg.length;
    if(left > 0){
        msgErorr.innerText = `${left} more characters are required`;
        return false;
    }
    msgErorr.innerHTML = '<i class="fa-regular fa-circle-check"></i>';
    return true;
}

function validateForm(){
    if(!validateName() || !validatePhone() || !validateEmail() || !validateMessage()){
        btnErorr.style.display = "block";
        btnErorr.innerText = "Please fix the erorr!";
        setTimeout( () => {btnErorr.style.display = "none"},1500);
        return false;
    }
}