`WHERE vs HAVING`  

## 1. WHERE Clause
The WHERE clause filters individual rows before grouping and aggregation.
```sql
SELECT
    ROW_NUMBER() OVER (ORDER BY usr.display_name) AS SrNo,
    usr.display_name,
    usr.age
FROM
    z_users AS usr
WHERE
    usr.age >= 25;
```   
#### `output`:  
| srno | display_name    | age |
| ---- | --------------- | --- |
| 1    | Amit Kulkarni   | 30  |
| 2    | Ganesh Chougale | 27  |
| 3    | Neha Joshi      | 26  |
| 4    | Priya Deshmukh  | 27  |
| 5    | Rahul Sharma    | 28  |

## 2. HAVING Clause
The HAVING clause filters groups after GROUP BY and aggregation.
```sql
SELECT
    ROW_NUMBER() OVER (ORDER BY usr.age) AS SrNo,
    usr.age,
    COUNT(*) AS TotalUsers
FROM
    z_users AS usr
GROUP BY
    usr.age
HAVING
    COUNT(*) >= 2;
```   
#### `output`:  
| srno | age | totalusers |
| ---- | --- | ---------- |
| 1    | 27  | 2          |