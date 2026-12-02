## 1. String or binary data would be truncated.
- SQL error  
**Meaning:** The assigned string or binary value exceeds the maximum size defined for the destination table column.  
**Example:**
```sql
Column: Name VARCHAR(10)
Value:  'Akash Patil'
```
- Maximum allowed length: 10 characters
- Actual value length: 11 characters
- Result: Truncation error.

