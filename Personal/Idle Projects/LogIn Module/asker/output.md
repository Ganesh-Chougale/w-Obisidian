
see this.
```
LogIn Module
├── asker/
│   ├── 01.md
│   ├── 02 JS Backend Setup.md
│   ├── 02 Py Backend Setup.md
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
│       ├── handlers/
│       │   ├── login_handler.js
│       │   └── register_handler.js
│       ├── services/
│       │   └── auth_service.js
│       ├── testings/
│       │   ├── testArray.js
│       │   └── testObject.js
│       ├── ui_elements/
│       │   └── toast.js
│       └── uid.js
├── js_backend.zip
└── py_backend/
    ├── authentication/
    │   ├── __init__.py
    │   ├── auth_business.py
    │   ├── auth_routes.py
    │   └── auth_schemas.py
    ├── database/
    │   ├── __init__.py
    │   ├── connection.py
    │   └── user_queries.py
    ├── requirements.txt
    ├── routes/
    │   └── APIs.py
    ├── security/
    │   ├── __init__.py
    │   └── password.py
    ├── server.py
    └── testings/
        ├── __init__.py
        ├── be_online.py
        └── db_online.py
```
if everything is fine then lets move to next parts.

Registration
Frontend → API → validation → password hashing → PostgreSQL.

what should we use for hashing?