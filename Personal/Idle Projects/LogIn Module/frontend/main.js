// Login 
const BTN_LOGIN = document.getElementById('btnLogin');



// Resgiter
const BTN_REGISTER = document.getElementById('btnRegister');


BTN_LOGIN.addEventListener('click', (e)=>{
    e.preventDefault();
    debugger;

    const LOGIN_EMAIL = document.getElementById('loginEmail').value;
    const LOGIN_PASSWORD = document.getElementById('loginPassword').value;    

    let loginObj = {
        loginId: LOGIN_EMAIL,
        loginPassword: LOGIN_PASSWORD
    }

    testObjData(loginObj)
})

BTN_REGISTER.addEventListener('click', (e)=>{
    e.preventDefault();
    const FULL_NAME = document.getElementById('registerFullName').value;
    const PHONE_NO = document.getElementById('registerPhone').value;
    const CITY = document.getElementById('registerCity').value;
    const COUNTRY = document.getElementById('registerCountry').value;
    const DOB = document.getElementById('registerDOB').value;
    const REGISTER_EMAIL = document.getElementById('registerEmail').value;
    const REGISTER_PASSWORD = document.getElementById('registerPassword').value;
    const CONFIRM_PASSWORD = document.getElementById('confirmPassword').value;

   
    if(REGISTER_PASSWORD != CONFIRM_PASSWORD){
       alert("passord do not matches")
       return false;
    }

    let registerObj = {
        fullName: FULL_NAME,
        phoneNo: PHONE_NO,
        city: CITY,
        country: COUNTRY,
        dob: DOB,
        registerEmail: REGISTER_EMAIL,
        registerPassword: REGISTER_PASSWORD
    }

    testObjData(registerObj)

})

// testing purpose
function testObjData(dataObject) {
    console.log("-".repeat(200));
    console.log("Object:", dataObject);
    alert(JSON.stringify(dataObject, null, 2));
    console.log("-".repeat(200));
}
function testArrayData(dataArray) {
    console.log("-".repeat(200));
    console.log("Array:", dataArray);
    alert(JSON.stringify(dataArray, null, 2));
    console.log("-".repeat(200));
}