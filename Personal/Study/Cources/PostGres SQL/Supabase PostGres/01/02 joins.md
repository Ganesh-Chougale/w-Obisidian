## 1. Inner Join
![Discription](../Z_media/01/02.png "Inner Join")  
```sql
SELECT
    ROW_NUMBER() OVER (ORDER BY usr.display_name, coms.body) AS SrNo,
    usr.display_name,
    coms.body
FROM 
    z_users AS usr

    INNER JOIN comments AS coms 
    ON coms.user_id = usr.id;
```   

## 2. Left Join
![Discription](../Z_media/01/03.png "Left Join")  
```sql
SELECT
    ROW_NUMBER() OVER (ORDER BY usr.display_name, coms.body) AS SrNo,
    usr.display_name,
    coms.body
FROM 
    z_users AS usr

    LEFT JOIN comments AS coms 
    ON coms.user_id = usr.id;
```   

## 3. Right Join
![Discription](../Z_media/01/03.png "Right Join")  
```sql
SELECT
    ROW_NUMBER() OVER (ORDER BY usr.display_name, coms.body) AS SrNo,
    usr.display_name,
    coms.body
FROM 
    z_users AS usr

    RIGHT JOIN AS comments coms 
    ON coms.user_id = usr.id;
```  

## 4. Full Join
![Discription](../Z_media/01/04.png "Full Join")  
```sql
SELECT
    ROW_NUMBER() OVER (ORDER BY usr.display_name, coms.body) AS SrNo,
    usr.display_name,
    coms.body
FROM 
    z_users AS usr

    FULL JOIN comments AS coms 
    ON coms.user_id = usr.id;
```  

## 5. Cross Join
![Discription](../Z_media/01/05.png "Cross Join")  
```sql
select 
    ROW_NUMBER() OVER (ORDER BY usr.display_name) AS SrNo,
    usr.display_name, 
    s.status
from
    z_users AS usr
    
    CROSS JOIN (values ('draft'), ('published'), ('archived')) as s(status);    
```  
#### `output`:  


## 6. Self Join
![Discription](../Z_media/01/06.png "Self Join")  
```sql
SELECT 
    P1.display_name AS User1,
    P2.display_name AS User2,
    P1.age
FROM 
    z_users AS P1

    JOIN z_users AS P2
    ON P1.age = P2.age
    AND P1.id < P2.id; -- to avoid duplicate pairs and prevent a user from matching with themselves   
```  