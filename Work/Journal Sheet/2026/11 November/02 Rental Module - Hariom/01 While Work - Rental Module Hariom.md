# While Work
## Date: `04-11-2026 (Wednesday | बुधवार)` to  
## A. Menu Images
### Images: 
`Index Page`
![alt](../../Z_imagges/11/02.png)
## B. Work Section
```yml
Menu Path   : 
                - Sales => Orders => Service Order => Rental Button (New Middle page) 
                - Procurement => Purchase Order => Rental Po Order => New Button (Hari Om Middle page)
Menu Ids    : 
Ticket      : 2627-000202
Description : 
```  
## C. Database
#### New Tables
```yml
Tables     : 
```  
#### New Tables
```yml
SPs        : 
```
#### New column in old tables 
```yml
1. ERP_MASTERS..VW_TRN_PO_H = EMP_CODE1
2. HARIOM_MASTERS..VW_TRN_PO_H (Changed, see in after work)
3. HO_ENT_ERP_LIVE..MST_CUST_SUPP_ITEM = BARCODE_DATA	nvarchar(100)	Checked
4. HO_ENT_ERP_LIVE..TRN_ACCT_MAT_H = 
                                        IS_PRINT	int	Checked
                                        PACKING_STATUS_CODE	int	Checked
```
## D. Programming
`WFC` - 
```yml
D to D      : 
BO          : 
Controller  : ServiceOrderController, RentalPoController
View        : 
                - ServiceOrder (Creates = 5)    : [Index,  Approve, Edit, Delete, Details]
                - ServiceOrder (Changes = 3)    : [ServiceRentalOrderList, CreateHoRentalServiceOrder, CreateRentalSo]
                - RentalPo (Creates = 5)        : [Create, Approve, Edit, Delete, Details]
                - RentalPo (Changes = 2)        : [RentalOrderList, CreateHoRentalPo]
```  
## E. Git
```yml
Push Date   : 
```  

----------------------------------------------------------------------------------------------------  