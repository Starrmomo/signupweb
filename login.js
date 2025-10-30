import validator from "https://cdn.jsdelivr.net/npm/validator@13.15.20/+esm"

const useremail = document.getElementById("email")
const userpassword = document.getElementById("password")
const button = document.getElementById("lock-button")
const userlock = document.getElementById("lockimg")
const userform = document.getElementById("imgform")


button.addEventListener("click", function(){
     
    if(userpassword.type === "password" ){
   userpassword.type = "text"

   userlock.src = "./image/lock.svg"
   if(userlock.src = "./image/lock.svg"){
    return true
   }

    }
    else{
        userpassword.type = "password" 
return userlock.src="./image/unlock.svg"

    }

})
//function validate(t){}

const validate = async (e) => {
    e.preventDefault
    const checkemail = useremail.value;
    const checkpassword = userpassword.value;
console.log(validator.isEmail(checkemail))
//console.log(validator.isPassword(checkpassword))


}

userform.addEventListener("submit", validate);













