```js
const TrnNo = "101262770112000009"; 
const TransactionType = TrnNo.substring(7, 10);
const TransactionSubType = TrnNo.substring(11, 13);
console.log("Main Menu:", TransactionType);
console.log("Sub Menu:", TransactionSubType);
```  
```sql
DECLARE @TrnNo VARCHAR(18) = '101262770112000009';
DECLARE @TransactionType VARCHAR(3) = SUBSTRING(@TrnNo, 8, 3);
DECLARE @TransactionSubType VARCHAR(2) = SUBSTRING(@TrnNo, 11, 12);
PRINT 'Main Menu: ' + @TransactionType;
PRINT 'Sub Menu: ' + @TransactionSubType;
```   