- What Columns has Null Values?
- Which Columns has Null Values?
```sql

DECLARE @TableName NVARCHAR(256) = ''; -- table name here
DECLARE @WhereClause NVARCHAR(MAX) = ''; -- where clause here

DECLARE @SQL NVARCHAR(MAX) = '';

SELECT @SQL = @SQL +
    CASE WHEN @SQL = '' THEN '' ELSE ' UNION ALL ' END +
    'SELECT ''' + COLUMN_NAME + ''' AS ColumnName
     FROM ' + QUOTENAME(TABLE_SCHEMA) + '.' + QUOTENAME(TABLE_NAME) + '
     WHERE ' + @WhereClause + '
       AND ' + QUOTENAME(COLUMN_NAME) + ' IS NULL
     HAVING COUNT(*) > 0'
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = @TableName;

EXEC sp_executesql @SQL;

```   
eg
```sql
DECLARE @TableName NVARCHAR(256) = 'TRN_ACCT_MAT_H';
DECLARE @WhereClause NVARCHAR(MAX) = 'TRN_NO = 101262790411000001 AND AMEND_NO = 0';

DECLARE @SQL NVARCHAR(MAX) = '';

SELECT @SQL = @SQL +
    CASE WHEN @SQL = '' THEN '' ELSE ' UNION ALL ' END +
    'SELECT ''' + COLUMN_NAME + ''' AS ColumnName
     FROM ' + QUOTENAME(TABLE_SCHEMA) + '.' + QUOTENAME(TABLE_NAME) + '
     WHERE ' + @WhereClause + '
       AND ' + QUOTENAME(COLUMN_NAME) + ' IS NULL
     HAVING COUNT(*) > 0'
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = @TableName;

EXEC sp_executesql @SQL;
```   