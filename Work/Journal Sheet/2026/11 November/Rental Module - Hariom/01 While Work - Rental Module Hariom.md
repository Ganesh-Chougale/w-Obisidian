# While Work
## Date: `04-11-2026 (Wednesday | बुधवार)` to  
## A. Menu Images
### Images: 
`Index Page`
![alt](../../Z_imagges/11/02.png)
## B. Work Section
```yml
Menu Path   : 
                - Sales => Orders => Service Order => Rental Button (New Middle page, HARIOM side) 
                - Procurement => Purchase Order => Rental Po Order => New Button (HARIOM side)
                - Sales => Sales invoice => Service Invoice => Ag Rental Button (HARIOM side)
                - Finance => Purchase Invoice => Service Purchase Ag Po => Ag Rental Button (SRF side)
                - Master => Material => Rental Items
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
SPs        : HARIOM_MASTERS..SP_HARI_OM_RENTAL_ORDER_LIST
```
#### New column in old tables 
```yml
1. ERP_MASTERS..VW_TRN_PO_H = EMP_CODE1
2. HO_ENT_ERP_LIVE..MST_CUST_SUPP_ITEM = BARCODE_DATA	nvarchar(100)	Checked
3. HO_ENT_ERP_LIVE..TRN_ACCT_MAT_H = 
                                        IS_PRINT	int	Checked
                                        PACKING_STATUS_CODE	int	Checked
4. ERP_MASTERS..MST_RENTAL_ITEM = REF_MAT_CODE	int	Checked
5. HARIOM_MASTERS..MST_RENTAL_ITEM = REF_MAT_CODE	int	Checked
6. SRF_ERP..TRN_PO_MAT_I = RENTAL_MAT_CODE	int	Checked
7. HO_ENT_ERP_LIVE..TRN_PO_MAT_I = RENTAL_MAT_CODE	int	Checked
```
```yml
1. HARIOM_MASTERS..VW_TRN_PO_H (Changed, see in after work)

```  

## D. Programming
`WFC` - 
```yml
D to D      : 
BO          : 
Controller  : ServiceOrderController, RentalPoController, ServiceInvoiceController
View        : 
                - ServiceOrder (Changes = 5)    : [Index,  Approve, Edit, Delete, Details]
                - ServiceOrder (Creates = 3)    : [ServiceRentalOrderList, CreateHoRentalServiceOrder, CreateRentalSo]
                - RentalPo (Changes = 5)        : [Create, Approve, Edit, Delete, Details]
                - RentalPo (Creates = 2)        : [RentalOrderList, CreateHoRentalPo]
                - ServiceInvoice (Creates = 4)  : [CreateRentalServiceOrder, EditServInv, DeleteServInv, DetailsSerInv]
                - ServicePurchaseAgPo (Creates = ) : [PendingRentalPurchaseInvoiceList]
```  
## E. Git
```yml
Push Date   : 
```  

----------------------------------------------------------------------------------------------------  