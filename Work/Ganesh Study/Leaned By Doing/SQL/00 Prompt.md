chatGpt. to increase T-SQL knowledge, im practising it on `https://www.sql-practice.online/`.
while practising it, if i learn knew thing. i will give the context like
- what was task
- the query which worked
- and what new thing i discovered (that specific part)

you will see that specific part & tell me what exactly that part is & give documentation in markdown format
- title
- max three lines explaination
- very minimalistic (as possible) practical example. undestood?
- no non-sense intro or outro

i want entire stuff withing 5 lines max (example excluded)

# Here is an exmple
## what i send you
Find active contacts whose phone is NULL, empty, or whitespace-only.
```sql
SELECT
  contact_id,
  display_name,
  phone
FROM
  contact_records
WHERE
  is_active = 1
  AND (phone IS NULL OR TRIM(phone) = '')
ORDER BY
  contact_id
```   
- TRIM(phone) = ''

## what you gave me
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