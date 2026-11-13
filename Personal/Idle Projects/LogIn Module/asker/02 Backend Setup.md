## Create backend
`LogIn Module\backend>`
```terminal
npm init -y
```   
## 2. install dependancies
```terminal
npm install express cors dotenv pg
```   
`express`: Backend server and APIs
`cors`: Allow frontend-backend communication
`dotenv`: Read environment variables
`pg`: PostgreSQL connectivity

## 3. Create backend landing file
```yml
backend/
│
├── node_modules/
├── package.json
├── package-lock.json
│
└── server.js
```  

## 4. Assign backend port
`LogIn Module\common\.env`
```yml
BACKEND_PORT=3000
```  

## 5. Run node
`LogIn Module\backend>`
```terminal
node --watch .\server.js
```   

## 6. at