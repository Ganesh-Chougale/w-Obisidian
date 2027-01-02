# PostgreSQL Practice Database — Blogging Application
![Discription](../Z_media/01/01.png "User-description-tooltip")  

## 1. Database Overview

This database represents a simple blogging application with three relational tables.

| Table | Purpose | Records |
|---|---|---:|
| `z_users` | Stores user information | 5 |
| `posts` | Stores posts created by users | 15 |
| `comments` | Stores comments written by users | 30 |
| **Total** | | **50** |

### Relationships

- One user can create multiple posts.
- One post can have multiple comments.
- One user can write multiple comments.

---

## 2. Drop Existing Tables

**Warning:** This permanently deletes the existing data in these three tables.

Execute this first when starting fresh.

```sql
-- DROP TABLE IF EXISTS comments;
-- DROP TABLE IF EXISTS posts;
-- DROP TABLE IF EXISTS z_users;
```

The order matters because `comments` and `posts` depend on other tables.

---

## 3. Create Tables

### 3.1 Create `z_users`

```sql
CREATE TABLE z_users (
    id UUID PRIMARY KEY,
    display_name TEXT,
    email TEXT,
    age INT CHECK (age >= 13),
    created_at TIMESTAMPTZ
);
```

**Constraint:** `age` must be 13 or greater.

### 3.2 Create `posts`

```sql
CREATE TABLE posts (
    id UUID PRIMARY KEY,

    user_id UUID
        REFERENCES z_users(id)
        ON DELETE CASCADE,

    title TEXT,

    status TEXT NOT NULL
        CHECK (status IN ('draft', 'published', 'archived')),

    metadata JSONB,
    created_at TIMESTAMPTZ
);
```

**Constraints:**
- `user_id` references `z_users.id`.
- `ON DELETE CASCADE`: deleting a user automatically deletes their posts.
- `status` cannot be NULL.
- Allowed status values: `draft`, `published`, `archived`.

### 3.3 Create `comments`

```sql
CREATE TABLE comments (
    id UUID PRIMARY KEY,

    post_id UUID
        REFERENCES posts(id)
        ON DELETE CASCADE,

    user_id UUID
        REFERENCES z_users(id)
        ON DELETE CASCADE,

    body TEXT,
    created_at TIMESTAMPTZ
);
```

**Constraints:**
- `post_id` references `posts.id`.
- `user_id` references `z_users.id`.
- Deleting a post automatically deletes its comments.
- Deleting a user automatically deletes their comments.

---

## 4. Insert Values

### 4.1 Insert rows into `z_users` — 5 records

```sql
INSERT INTO z_users
(id, display_name, email, age, created_at)
VALUES
('a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'Ganesh Chougale', 'ganesh.chougale@gmail.com', 25, '2025-08-12 09:30:00+05:30'),

('b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Rahul Sharma', 'rahul.sharma@gmail.com', 28, '2025-09-05 14:20:00+05:30'),

('c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'Priya Deshmukh', 'priya.deshmukh@gmail.com', 24, '2025-10-18 11:45:00+05:30'),

('d91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'Amit Kulkarni', 'amit.kulkarni@gmail.com', 30, '2025-11-22 16:10:00+05:30'),

('e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'Neha Joshi', 'neha.joshi@gmail.com', 26, '2025-12-02 10:00:00+05:30');
```

### 4.2 Insert rows into `posts` — 15 records

```sql
INSERT INTO posts
(id, user_id, title, status, metadata, created_at)
VALUES

-- Ganesh's posts
('101a2b3c-4d5e-4678-9012-a3b4c5d6e701',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'How to Build Your First Web Application',
 'published',
 '{"category":"programming","views":1450,"reading_time":8}',
 '2025-12-01 10:15:00+05:30'),

('102b3c4d-5e6f-4789-a123-b4c5d6e7f802',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'Understanding REST API Architecture',
 'published',
 '{"category":"programming","views":2100,"reading_time":12}',
 '2025-12-05 11:30:00+05:30'),

('103c4d5e-6f70-489a-b234-c5d6e7f8a903',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'Authentication and Authorization Explained',
 'draft',
 '{"category":"security","views":0,"reading_time":10}',
 '2025-12-12 09:00:00+05:30'),


-- Rahul's posts
('204d5e6f-7081-49ab-c345-d6e7f8a9b014',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Understanding Database Relationships',
 'published',
 '{"category":"database","views":2300,"reading_time":12}',
 '2025-12-02 13:30:00+05:30'),

('205e6f70-8192-4abc-d456-e7f8a9b0c125',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'SQL Joins with Practical Examples',
 'published',
 '{"category":"database","views":1850,"reading_time":9}',
 '2025-12-09 15:00:00+05:30'),

('206f7081-92a3-4bcd-e567-f8a9b0c1d236',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Introduction to PostgreSQL Indexes',
 'draft',
 '{"category":"database","views":0,"reading_time":7}',
 '2025-12-18 12:00:00+05:30'),


-- Priya's posts
('30708192-a3b4-4cde-f678-a9b0c1d2e347',
 'c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'Tips for Effective Time Management',
 'published',
 '{"category":"productivity","views":980,"reading_time":6}',
 '2025-12-03 15:45:00+05:30'),

('308192a3-b4c5-4def-8901-b0c1d2e3f458',
 'c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'Building Consistent Daily Habits',
 'published',
 '{"category":"lifestyle","views":1320,"reading_time":8}',
 '2025-12-11 10:20:00+05:30'),

('3092a3b4-c5d6-4e0f-9012-c1d2e3f4a569',
 'c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'How to Stay Focused While Learning',
 'published',
 '{"category":"education","views":1670,"reading_time":7}',
 '2025-12-20 14:30:00+05:30'),


-- Amit's posts
('40a3b4c5-d6e7-4f10-a123-d2e3f4a5b670',
 'd91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'Getting Started with Cloud Computing',
 'published',
 '{"category":"technology","views":3200,"reading_time":11}',
 '2025-12-04 09:15:00+05:30'),

('41b4c5d6-e7f8-4012-b234-e3f4a5b6c781',
 'd91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'Introduction to Docker Containers',
 'published',
 '{"category":"devops","views":2750,"reading_time":10}',
 '2025-12-14 11:45:00+05:30'),

('42c5d6e7-f8a9-4123-c345-f4a5b6c7d892',
 'd91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'Understanding CI/CD Pipelines',
 'draft',
 '{"category":"devops","views":0,"reading_time":9}',
 '2025-12-22 16:00:00+05:30'),


-- Neha's posts
('50d6e7f8-a9b0-4234-d456-a5b6c7d8e903',
 'e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'The Basics of Digital Marketing',
 'published',
 '{"category":"marketing","views":1950,"reading_time":8}',
 '2025-12-06 10:30:00+05:30'),

('51e7f8a9-b0c1-4345-e567-b6c7d8e9f014',
 'e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'Understanding Consumer Behaviour',
 'published',
 '{"category":"marketing","views":2450,"reading_time":12}',
 '2025-12-16 13:15:00+05:30'),

('52f8a9b0-c1d2-4456-f678-c7d8e9f0a125',
 'e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'Social Media Marketing Strategies',
 'draft',
 '{"category":"marketing","views":0,"reading_time":9}',
 '2025-12-25 17:00:00+05:30');
```

### 4.3 Insert rows into `comments` — 30 records

Two comments for each post.

```sql
INSERT INTO comments
(id, post_id, user_id, body, created_at)
VALUES

-- Comments on Ganesh's first post
('a0010001-1111-4111-8111-000000000001',
 '101a2b3c-4d5e-4678-9012-a3b4c5d6e701',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'This is a very useful introduction. Looking forward to more tutorials!',
 '2025-12-02 11:30:00+05:30'),

('a0010002-1111-4111-8111-000000000002',
 '101a2b3c-4d5e-4678-9012-a3b4c5d6e701',
 'c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'Could you also explain how authentication works?',
 '2025-12-02 14:15:00+05:30'),


-- Comments on Ganesh's second post
('a0020001-2222-4222-8222-000000000001',
 '102b3c4d-5e6f-4789-a123-b4c5d6e7f802',
 'd91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'The REST architecture explanation is excellent.',
 '2025-12-06 09:20:00+05:30'),

('a0020002-2222-4222-8222-000000000002',
 '102b3c4d-5e6f-4789-a123-b4c5d6e7f802',
 'e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'Very informative. The examples made it easier to understand.',
 '2025-12-06 12:45:00+05:30'),


-- Comments on Ganesh's third post
('a0030001-3333-4333-8333-000000000001',
 '103c4d5e-6f70-489a-b234-c5d6e7f8a903',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Please publish this soon. Authentication is an important topic.',
 '2025-12-13 10:00:00+05:30'),

('a0030002-3333-4333-8333-000000000002',
 '103c4d5e-6f70-489a-b234-c5d6e7f8a903',
 'e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'Would love to see an example using JWT.',
 '2025-12-13 15:30:00+05:30'),


-- Comments on Rahul's first post
('a0040001-4444-4444-8444-000000000001',
 '204d5e6f-7081-49ab-c345-d6e7f8a9b014',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'Great explanation of primary and foreign keys!',
 '2025-12-03 09:45:00+05:30'),

('a0040002-4444-4444-8444-000000000002',
 '204d5e6f-7081-49ab-c345-d6e7f8a9b014',
 'c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'The relationship examples were particularly helpful.',
 '2025-12-03 16:20:00+05:30'),


('a0050002-5555-4555-8555-000000000002',
 '205e6f70-8192-4abc-d456-e7f8a9b0c125',
 'e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'Please share more advanced SQL examples.',
 '2025-12-10 14:30:00+05:30'),


('a0060002-6666-4666-8666-000000000002',
 '206f7081-92a3-4bcd-e567-f8a9b0c1d236',
 'c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'Looking forward to the published version.',
 '2025-12-19 15:20:00+05:30'),


-- Comments on Priya's first post
('a0070001-7777-4777-8777-000000000001',
 '30708192-a3b4-4cde-f678-a9b0c1d2e347',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'I really need to improve my daily productivity. Thanks!',
 '2025-12-04 10:10:00+05:30'),

-- Comments on Priya's second post
('a0080001-8888-4888-8888-000000000001',
 '308192a3-b4c5-4def-8901-b0c1d2e3f458',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Consistency is definitely more important than motivation.',
 '2025-12-12 09:30:00+05:30'),

('a0080002-8888-4888-8888-000000000002',
 '308192a3-b4c5-4def-8901-b0c1d2e3f458',
 'd91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'I will try following these habits from next week.',
 '2025-12-12 14:00:00+05:30'),


-- Comments on Priya's third post
('a0090001-9999-4999-8999-000000000001',
 '3092a3b4-c5d6-4e0f-9012-c1d2e3f4a569',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'Removing distractions really helps with learning.',
 '2025-12-21 10:30:00+05:30'),



-- Comments on Amit's first post
('a0100001-aaaa-4aaa-8aaa-000000000001',
 '40a3b4c5-d6e7-4f10-a123-d2e3f4a5b670',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'Cloud computing is becoming essential for developers.',
 '2025-12-05 09:15:00+05:30'),


-- Comments on Amit's second post
('a0110001-bbbb-4bbb-8bbb-000000000001',
 '41b4c5d6-e7f8-4012-b234-e3f4a5b6c781',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Docker makes application deployment much easier.',
 '2025-12-15 10:00:00+05:30'),

('a0110002-bbbb-4bbb-8bbb-000000000002',
 '41b4c5d6-e7f8-4012-b234-e3f4a5b6c781',
 'e56c2a84-9f31-47d0-8b15-4c7e3a6d9205',
 'The container explanation was very clear.',
 '2025-12-15 14:45:00+05:30'),


-- Comments on Amit's third post
('a0120001-cccc-4ccc-8ccc-000000000001',
 '42c5d6e7-f8a9-4123-c345-f4a5b6c7d892',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'CI/CD is an important part of modern development.',
 '2025-12-23 11:20:00+05:30'),


-- Comments on Neha's first post
('a0130001-dddd-4ddd-8ddd-000000000001',
 '50d6e7f8-a9b0-4234-d456-a5b6c7d8e903',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Digital marketing has become important for every business.',
 '2025-12-07 10:00:00+05:30'),

('a0130002-dddd-4ddd-8ddd-000000000002',
 '50d6e7f8-a9b0-4234-d456-a5b6c7d8e903',
 'd91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'Very useful introduction for beginners.',
 '2025-12-07 14:30:00+05:30'),


-- Comments on Neha's second post
('a0140001-eeee-4eee-8eee-000000000001',
 '51e7f8a9-b0c1-4345-e567-b6c7d8e9f014',
 'a12f3b61-8d42-4e91-b507-6c2a9f8e1340',
 'Consumer behaviour is fascinating to study.',
 '2025-12-17 09:45:00+05:30'),

('a0140002-eeee-4eee-8eee-000000000002',
 '51e7f8a9-b0c1-4345-e567-b6c7d8e9f014',
 'c47e9a13-6b82-4d05-a731-9f2c8e5b6041',
 'Understanding customers is the key to good marketing.',
 '2025-12-17 13:20:00+05:30'),


-- Comments on Neha's third post
('a0150001-ffff-4fff-8fff-000000000001',
 '52f8a9b0-c1d2-4456-f678-c7d8e9f0a125',
 'b83d5c27-1a94-4f62-9e08-3d7b6a2c5149',
 'Social media strategies need to evolve constantly.',
 '2025-12-26 10:15:00+05:30'),

('a0150002-ffff-4fff-8fff-000000000002',
 '52f8a9b0-c1d2-4456-f678-c7d8e9f0a125',
 'd91b6f42-3c75-48a0-b216-7e5d9a2c8340',
 'Looking forward to more marketing insights.',
 '2025-12-26 15:40:00+05:30');
```

---

## 5. Verify Inserted Records

```sql
SELECT 'z_users' AS table_name, COUNT(*) AS total_records
FROM z_users

UNION ALL

SELECT 'posts', COUNT(*)
FROM posts

UNION ALL

SELECT 'comments', COUNT(*)
FROM comments;
```

### Expected result

| Table | Records |
|---|---:|
| z_users | 5 |
| posts | 15 |
| comments | 30 |
| **Total** | **50** |

---