-- Syntax
ALTER TABLE table_name
ADD
    column_name1 INT NULL,      -- Allow Nulls = Checked
    column_name2 INT NOT NULL;  -- Allow Nulls = Unchecked

-- Example
ALTER TABLE TRN_ACCT_MAT_H
ADD
    IS_PRINT INT NULL,
    PACKING_STATUS_CODE INT NULL;