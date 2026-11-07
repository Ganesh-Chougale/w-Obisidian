- fetch db name using company id
```sql
SELECT 
    ISNULL(MAX(DB_NAME), '') 
FROM 
    MST_COMPANY
WHERE
    COMPANY_ID = 101 -- change company code here
```   

```sql
    DECLARE @TARGET_DBNAME NVARCHAR(128);
    SELECT 
        @TARGET_DBNAME = ISNULL(MAX(DB_NAME), '') 
    FROM 
        MST_COMPANY
    WHERE
        COMPANY_ID = @COMPANY_ID;
```  