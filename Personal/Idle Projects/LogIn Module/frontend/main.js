import { generateUID } from './sub_scripts/uid.js';
import { testBackend, testDatabase } from './sub_scripts/backend_connection_test.js';
import { testArrayData } from './sub_scripts/testings/testArray.js'
import { testObjData } from './sub_scripts/testings/testObject.js'


// Backend Connection Test
testBackend();
testDatabase();

// Login 
const BTN_LOGIN = document.getElementById('btnLogin');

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


// Resgiter
const BTN_REGISTER = document.getElementById('btnRegister');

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
    debugger;
    const newId = generateUID();
    alert(newId);
    testObjData(registerObj)

})