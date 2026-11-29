## 3 + 4 + 3 + 2 + 2 + 4 = `18 digits Transaction Number`  
| 3[Digits] (1, 3) | 4[Digits] (4, 4) | 3[Digits] (8, 3) | 2[Digits] (11, 2)    | 2[Digits] (13, 2) | 4[Digits] (15,4) |
| ---------------- | ---------------- | ---------------- | -------------------- | ----------------- | ---------------- |
|   Company Id     | Financial Year   | Transaction Type | Transaction Sub Type | Monthly Number    | Auto increment   |
---  

`Transaction Series` = `Transaction Sub Type`  

E.g  
`101192020611092596`  
| Numnering|    Descriptions        |   Disect                                      |
| -------- | ---------------------- | --------------------------------------------- |
| 3 Digits |	Company ID:			|   `101`                                       |
| 4 Digits | 	Financial Year:		|   `1920`(FY: 2019 - 2020)                     |
| 3 Digits | 	Transaction Type:	|   `206`                                       |
| 2 Digits |	Tran Sub Type:  	|   `11`                                        |
| 2 Digits |	Monthly Numerics:	|   `09` (September/ or sometimes default 00)   |
| 4 Digits |	Auto-Increment:		|   `2596`                                      |
---  
```csharp
ShortTrnNo = x.TRN_NO.ToString().Substring(3, 4) + "-" + x.TRN_NO.ToString().Substring(x.TRN_NO.ToString().Length - 6),
```  
Final Output will be   
`1920-092596`  

## Seperate Selection
```sql
-- Check Transaction DB & Master DB Matches
DECLARE @TrnNo BIGINT = ''

SELECT
	COMPANY.COMPANY_ID AS 'Company Id',
	COMPANY.COMPANY_SHORT_NAME AS 'Company Short Name',
	COMPANY.COMPANY_NAME AS 'Company Long Name',
	CONCAT('20', SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 4, 2), ' - ',  '20', SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 6, 2)) AS 'Financial Year',
	SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 8, 3) AS 'Transaction Type',
	SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 11, 2) AS 'Transaction Sub Type',
	SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 13, 2) AS 'Month',
	SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 15, 4) AS 'Auto Increament'
FROM
	ERP_MASTERS..MST_COMPANY AS COMPANY

WHERE
	COMPANY.COMPANY_ID = SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 1, 3);


SELECT 
	SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 8, 3) AS 'Transaction Type',
	CTT.SHORT_NARRATION,
	CTT.LONG_DESCRIPTION
FROM 
	ERP_MASTERS..CNF_TRAN_TYPES AS CTT
WHERE
	CTT.TRAN_TYPE = SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 8, 3)
	AND CTT.TRAN_SUB_TYPE = SUBSTRING(CONVERT(VARCHAR(20), @TrnNo), 11, 2);
```   
## Solo Selection
```sql
-- Check Transaction DB & Master DB Matches
DECLARE @TrnNo BIGINT = '';

SELECT
    COMPANY.COMPANY_ID AS 'Company Id',
    COMPANY.COMPANY_SHORT_NAME AS 'Company Short Name',
    COMPANY.COMPANY_NAME AS 'Company Long Name',
    CONCAT('20', SUB_QRY.FinYearStart, ' - 20', SUB_QRY.FinYearEnd) AS 'Financial Year',
    SUB_QRY.TranType AS 'Transaction Type',
    SUB_QRY.TranSubType AS 'Transaction Sub Type',
    CTT.SHORT_NARRATION AS 'Short Narration',
    CTT.LONG_DESCRIPTION AS 'Long Description',
    SUB_QRY.TranMonth AS 'Month',
    SUB_QRY.AutoInc AS 'Auto Increment'
FROM 
    (SELECT CONVERT(VARCHAR(20), @TrnNo) AS myString) AS RawTrn

    CROSS APPLY 
            (
                SELECT 
                    SUBSTRING(myString, 1, 3)  AS CompanyId,
                    SUBSTRING(myString, 4, 2)  AS FinYearStart,
                    SUBSTRING(myString, 6, 2)  AS FinYearEnd,
                    SUBSTRING(myString, 8, 3)  AS TranType,
                    SUBSTRING(myString, 11, 2) AS TranSubType,
                    SUBSTRING(myString, 13, 2) AS TranMonth,
                    SUBSTRING(myString, 15, 4) AS AutoInc
            ) AS SUB_QRY

    LEFT JOIN ERP_MASTERS..MST_COMPANY AS COMPANY
    ON COMPANY.COMPANY_ID = SUB_QRY.CompanyId

    LEFT JOIN ERP_MASTERS..CNF_TRAN_TYPES AS CTT
    ON CTT.TRAN_TYPE = SUB_QRY.TranType
    AND CTT.TRAN_SUB_TYPE = SUB_QRY.TranSubType;
```   