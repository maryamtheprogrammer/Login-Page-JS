let password = document.getElementById("password");
  let eye = document.getElementById("eye");
  let email = document.getElementById("email");
  let btn = document.getElementById("btn");

let emailCorrect = 'abc@example.com';
let passwordCorrect = 12345;

  btn.addEventListener('click', () =>{
    if(email.value == emailCorrect && password.value == passwordCorrect){
        alert('Login Successful!')
        console.log(`Email: ${email.value}`);
    console.log(`Password: ${password.value}`);
        email.value = '';
    password.value = '';
    
    }else{
        alert('Wrong Email or PAssword')
    }
  })



  password.addEventListener('input' , () =>{
     if (password.value.length > 0) {
      eye.style.display = "inline";
    } else {
      eye.style.display = "none";
    }
  }) 
   


  eye.addEventListener('click', () => {
    if (password.type === "password") {
      password.type = "text";
    } else {
      password.type = "password";
    }
  }) 
    
 