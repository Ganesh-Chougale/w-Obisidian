Here is the complete PostgreSQL 14 script, from database creation to both tables.

### 1. Create Database
```sql
CREATE DATABASE "PRACTICE_GANESH";
```

### 2. Connect to Database
In PostgreSQL `psql`:
```sql
\c "PRACTICE_GANESH"
```

### 3. Create `users` Table
```sql
CREATE TABLE users
(
    user_id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Create `user_profiles` Table
```sql
CREATE TABLE user_profiles
(
    profile_id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    phone_number VARCHAR(15),
    city VARCHAR(100),
    country VARCHAR(100),
    date_of_birth DATE,

    CONSTRAINT fk_user_profiles_users
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);
```

### 5. Verify Tables
```sql
-- List tables
\dt

-- Inspect users
\d users

-- Inspect user_profiles
\d user_profiles
```

### Final Database Structure
```
PRACTICE_GANESH
│
├── users
│   ├── user_id (PK)
│   ├── full_name
│   ├── email
│   ├── password_hash
│   ├── is_active
│   └── created_at
│
└── user_profiles
    ├── profile_id (PK)
    ├── user_id (FK, UNIQUE)
    ├── phone_number
    ├── city
    ├── country
    └── date_of_birth
```