CG, change in plan.
we have to shift from node backend to python backend. i zipped the node backend. having this time because i want to give you it this time.
see it. im gonna delete the folder, keep the zip for refference (later i will convert the same python backend to js). now give me update folder stucture for py_backend & its counterpart files

## Folder Structure
```
LogIn Module
├── asker/
│   ├── 01.md
│   ├── 02 Backend Setup.md
│   ├── 02 Database & Table Creation.md
│   ├── output.md
│   └── temp.md
├── common/
│   ├── .env
│   └── DB Info.md
├── frontend/
│   ├── Index.html
│   ├── main.js
│   ├── style.css
│   └── sub_scripts/
│       ├── backend_connection_test.js
│       ├── testings/
│       │   ├── testArray.js
│       │   └── testObject.js
│       ├── ui_elements/
│       │   └── toast.js
│       └── uid.js
├── js_backend/
└── js_backend.zip
    ├── package-lock.json
    ├── package.json
    └── server.js
```

---

## Code Summary
Idle Projects\LogIn Module\common\DB Info.md:
```sql
CREATE TABLE users
(
    USER_ID BIGSERIAL PRIMARY KEY,
    FULL_NAME VARCHAR(100) NOT NULL,
    EMAIL VARCHAR(255) NOT NULL UNIQUE,
    PASSWORD_HASH VARCHAR(255) NOT NULL,
    IS_ACTIVE BOOLEAN NOT NULL DEFAULT TRUE,
    CREATED_DATE_TIME TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	CHANGE_DATE_TIME TIMESTAMP DEFAULT CURRENT_TIMESTAMP	
);
```
```sql
CREATE TABLE user_profiles
(
    PROFILE_ID BIGSERIAL PRIMARY KEY,
    USER_ID BIGINT NOT NULL UNIQUE,
    PHONE_NUMBER VARCHAR(15),
    CITY VARCHAR(100),
    COUNTRY VARCHAR(100),
    DATE_OF_BIRTH DATE,
    CONSTRAINT fk_user_profiles_users
        FOREIGN KEY (USER_ID)
        REFERENCES users(USER_ID)
        ON DELETE CASCADE
);
```

Idle Projects\LogIn Module\frontend\Index.html:
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Account Access</title>
  <!-- Bootstrap 5 -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <!-- Custom CSS -->
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center login-wrapper">
    <div class="card login-card shadow-lg border-0">
      <div class="card-body p-4 p-md-5">
        <!-- Header -->
        <div class="text-center mb-4">
          <h3 class="fw-bold mb-2">Welcome</h3>
          <p class="text-muted">Access your account or create a new one.</p>
        </div>
        <!-- Login / Register Toggle -->
        <ul class="nav nav-pills nav-fill mb-4" id="authTabs">
          <li class="nav-item">
            <button class="nav-link active w-100" id="login-tab" data-bs-toggle="pill" data-bs-target="#login"
              type="button">
              Login
            </button>
          </li>
          <li class="nav-item">
            <button class="nav-link w-100" id="register-tab" data-bs-toggle="pill" data-bs-target="#register"
              type="button">
              Register
            </button>
          </li>
        </ul>
        <!-- Tab Content -->
        <div class="tab-content">
          <!-- LOGIN FORM -->
          <div class="tab-pane fade show active" id="login">
            <form id="loginForm">
              <!-- Email -->
              <div class="mb-3">
                <label for="loginEmail" class="form-label">
                  Email Address
                </label>
                <input type="email" class="form-control" id="loginEmail" placeholder="Enter your email"
                  autocomplete="email" required />
              </div>
              <!-- Password -->
              <div class="mb-3">
                <div class="d-flex justify-content-between">
                  <label for="loginPassword" class="form-label">
                    Password
                  </label>
                  <a href="#" class="small text-decoration-none">
                    Forgot Password?
                  </a>
                </div>
                <input type="password" class="form-control" id="loginPassword" placeholder="Enter your password"
                  autocomplete="current-password" required />
              </div>
              <!-- Remember Me -->
              <div class="mb-4">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="rememberMe" />
                  <label class="form-check-label" for="rememberMe">
                    Remember me
                  </label>
                </div>
              </div>
              <!-- Submit -->
              <button type="submit" id="btnLogin" class="btn btn-primary w-100 py-2">
                Login
              </button>
            </form>
          </div>
          <!-- REGISTER FORM -->
          <div class="tab-pane fade" id="register">
            <form id="registerForm">
              <!-- Full Name -->
              <div class="mb-3">
                <label for="registerFullName" class="form-label">
                  Full Name
                </label>
                <input type="text" class="form-control" id="registerFullName" placeholder="Enter your full name"
                  autocomplete="name" required />
              </div>
              <!-- Phone Number -->
              <div class="mb-3">
                <label for="registerPhone" class="form-label">
                  Phone Number
                </label>
                <input type="tel" class="form-control" id="registerPhone" placeholder="Enter your phone number" />
              </div>
              <!-- City -->
              <div class="mb-3">
                <label for="registerCity" class="form-label">
                  City
                </label>
                <input type="text" class="form-control" id="registerCity" placeholder="Enter your city" />
              </div>
              <!-- Country -->
              <div class="mb-3">
                <label for="registerCountry" class="form-label">
                  Country
                </label>
                <input type="text" class="form-control" id="registerCountry" placeholder="Enter your country" />
              </div>
              <!-- Date of Birth -->
              <div class="mb-3">
                <label for="registerDOB" class="form-label">
                  Date of Birth
                </label>
                <input type="date" class="form-control" id="registerDOB" />
              </div>
              <!-- Email -->
              <div class="mb-3">
                <label for="registerEmail" class="form-label">
                  Email Address
                </label>
                <input type="email" class="form-control" id="registerEmail" placeholder="Enter your email"
                  autocomplete="email" required />
              </div>              
              <!-- Password -->
              <div class="mb-3">
                <label for="registerPassword" class="form-label">
                  Password
                </label>
                <input type="password" class="form-control" id="registerPassword" placeholder="Create a password"
                  autocomplete="new-password" minlength="8" required />
              </div>
              <!-- Confirm Password -->
              <div class="mb-4">
                <label for="confirmPassword" class="form-label">
                  Confirm Password
                </label>
                <input type="password" class="form-control" id="confirmPassword" placeholder="Confirm your password"
                  autocomplete="new-password" minlength="8" required />
              </div>
              <!-- Submit -->
              <button type="submit" id="btnRegister" class="btn btn-primary w-100 py-2">
                Create Account
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
<!-- Toast Container -->
<div class="toast-container position-fixed top-0 end-0 p-3"
     id="toastContainer"
     aria-live="polite"
     aria-atomic="true">
</div>
  <!-- Bootstrap JS -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <!-- Custom JS -->
  <script type="module" src="main.js"></script>
</body>
</html>
```

Idle Projects\LogIn Module\frontend\main.js:
```js
import { generateUID } from './sub_scripts/uid.js';
import { testBackend } from './sub_scripts/backend_connection_test.js';
import { testArrayData } from './sub_scripts/testings/testArray.js'
import { testObjData } from './sub_scripts/testings/testObject.js'
// Backend Connection Test
testBackend();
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
```

Idle Projects\LogIn Module\frontend\style.css:
```css
body {
    background: #f3f5f9;
    font-family: Arial, Helvetica, sans-serif;
}
.login-wrapper {
    padding: 20px;
}
.login-card {
    width: 100%;
    max-width: 440px;
    border-radius: 14px;
}
.form-control {
    padding: 11px 13px;
    border-radius: 7px;
}
.form-control:focus {
    box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.12);
}
.nav-pills {
    background: #f0f2f5;
    padding: 5px;
    border-radius: 8px;
}
.nav-pills .nav-link {
    color: #555;
    border-radius: 6px;
    font-weight: 600;
}
.nav-pills .nav-link.active {
    background: #0d6efd;
    color: white;
}
.btn-primary {
    border-radius: 7px;
    font-weight: 600;
}
@media (max-width: 576px) {
    .login-card {
        max-width: 100%;
    }
}
```

Idle Projects\LogIn Module\frontend\sub_scripts\backend_connection_test.js:
```js
import { showToast } from './ui_elements/toast.js';
export const testBackend = async () => {
    try {
        const response = await fetch('http://localhost:3000/IsOnline');
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const data = await response.json();
        showToast('Backend connection is online!', 'success');
        console.log('Backend Connection:', data);
        return data;
    }
    catch (error) {
        showToast('Backend connection is offline!', 'danger');
        console.error('Backend Connection Failed:', error);
        return null;
    }
};
```

Idle Projects\LogIn Module\frontend\sub_scripts\testings\testArray.js:
```js
export const testArrayData = () => {
    console.log("-".repeat(200));
    console.log("Array:", dataArray);
    alert(JSON.stringify(dataArray, null, 2));
    console.log("-".repeat(200));
}
```

Idle Projects\LogIn Module\frontend\sub_scripts\testings\testObject.js:
```js
export const testObjData = () => {
    console.log("-".repeat(200));
    console.log("Object:", dataObject);
    alert(JSON.stringify(dataObject, null, 2));
    console.log("-".repeat(200));
}
```

Idle Projects\LogIn Module\frontend\sub_scripts\uid.js:
```js
export function generateUID(){
    const now = new Date();
    const userTimeZone = 'Asia/Kolkata'; // Uses IST even if run on a UTC server
    const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: userTimeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
    });
    const parts = Object.fromEntries(
        formatter.formatToParts(now).map(({ type, value }) => [type, value])
    );
    const hours = parts.hour === '24' ? '00' : parts.hour;
    const UID_STAMP = `${parts.year}${parts.month}${parts.day}${hours}${parts.minute}${parts.second}`;
    return UID_STAMP;
}
```

Idle Projects\LogIn Module\frontend\sub_scripts\ui_elements\toast.js:
```js
export function showToast(message, type = 'success', delay = 3500) {
    const container = document.getElementById('toastContainer');
    if (!container) {
        console.error('Toast container not found.');
        return;
    }
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    const wrapper = document.createElement('div');
    wrapper.className = 'd-flex';
    const body = document.createElement('div');
    body.className = 'toast-body';
    body.textContent = message;
    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'btn-close btn-close-white me-2 m-auto';
    closeButton.setAttribute('data-bs-dismiss', 'toast');
    closeButton.setAttribute('aria-label', 'Close');
    wrapper.append(body, closeButton);
    toast.appendChild(wrapper);
    container.appendChild(toast);
    const toastInstance = new bootstrap.Toast(toast, {
        animation: true,
        autohide: true,
        delay: delay
    });
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    }, { once: true });
    toastInstance.show();
}
```

Idle Projects\LogIn Module\js_backend\server.js:
```js
const express = require('express');
const cors = require('cors');
const path = require('path');
// Fetches env file from outside parent folder
require('dotenv').config({
    path: path.resolve(__dirname, '../common/.env')
});
const app = express();
const PORT = process.env.BACKEND_PORT || 3000;
// Middleware
app.use(cors({
    origin: [
        'http://localhost:5500',
        'http://127.0.0.1:5500',
        'http://localhost:5501',
        'http://127.0.0.1:5501',
    ]
}));
app.use(express.json());
// Health Check API
app.get('/IsOnline', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Backend is running successfully!'
    });
});
// Start Server
app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});
```



---

