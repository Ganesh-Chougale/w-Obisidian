Q. `How do you add a new column to a table containing 300 million records without taking the production database offline?`  
Concept: 
```txt
PROBLEM:
Add a new column to a 300-million-row production table.

WRONG APPROACH:
One giant UPDATE transaction. Why is this dangerous?
- You are updating 300 million records in one operation.
- It can create a huge transaction.
- It can generate substantial transaction logs (WAL).
- It can increase disk I/O and affect database performance.
- Long-running operations can create locking and availability problems.
- If the transaction fails, rollback can be expensive.

CORRECT APPROACH:

STAGE 1: SCHEMA CHANGE
    |
    |-- Add nullable column
    |-- No default value
    |-- Avoid immediate table-wide update
    |
STAGE 2: APPLICATION CHANGE
    |
    |-- Update application code
    |-- Populate the new column for new records
    |-- Prevent new NULL values
    |
STAGE 3: BACKFILL
    |
    |-- Update old records in batches
    |-- Process a few thousand records
    |-- Commit
    |-- Pause
    |-- Check database load
    |-- Repeat
    |
    V
MIGRATION COMPLETED
```   
`Answer`:
```txt
If I need to add a new column to a production table containing
300 million records, I would avoid updating all records in a
single transaction.

I would follow a three-stage migration approach.

First, I would add the new column as nullable without a default
value, avoiding an immediate table-wide update.

Second, I would modify the application code so that all new
records receive a valid value for the new column.

Third, I would backfill existing records using batch processing.
I would update a few thousand records at a time, commit each
batch, monitor database performance, and continue until all
existing records are updated.

This approach reduces the risk of long-running transactions,
excessive database load, and production downtime.
```   