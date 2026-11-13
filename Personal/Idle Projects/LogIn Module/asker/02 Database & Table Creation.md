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
    USER_ID BIGSERIAL PRIMARY KEY,
    FULL_NAME VARCHAR(100) NOT NULL,
    EMAIL VARCHAR(255) NOT NULL UNIQUE,
    PASSWORD_HASH VARCHAR(255) NOT NULL,
    IS_ACTIVE BOOLEAN NOT NULL DEFAULT TRUE,
    CREATED_DATE_TIME TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	CHANGE_DATE_TIME TIMESTAMP DEFAULT CURRENT_TIMESTAMP	
);
```

### 4. Create `user_profiles` Table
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
│   ├── USER_ID (PK)
│   ├── FULL_NAME
│   ├── EMAIL
│   ├── PASSWORD_HASH
│   ├── is_active
│   └── created_at
│
└── user_profiles
    ├── profile_id (PK)
    ├── USER_ID (FK, UNIQUE)
    ├── phone_number
    ├── city
    ├── country
    └── date_of_birth
```