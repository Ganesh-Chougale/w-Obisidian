### `TRIM()`  
Removes leading and trailing spaces from a string. Useful for identifying empty or whitespace-only strings.  
Returns an empty string (`''`) when the input contains only spaces. Can be used in a `WHERE` clause to filter whitespace-only values.

**Example:**
```sql
SELECT TRIM('   Hello   '); -- 'Hello'
```
```sql
SELECT 
    * 
FROM 
    contact_records
WHERE 
    TRIM(phone) = ''; -- remove columns whitespaces from both sides
```