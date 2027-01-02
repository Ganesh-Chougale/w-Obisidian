# While Work
## Date: `04-11-2026 (Wednesday | बुधवार)` to  
## A. Menu Images
### Images: 
`Index Page`
![alt](../../Z_imagges/11/02.png)
## B. Work Section
```yml
Menu Path   : 
                - Procurement => Purchase Order => Rental Po Order (SRF side)
                - Sales => Orders => Service Order => Rental Button (New Middle page, HARIOM side) 
                - Procurement => Purchase Order => Rental Po Order => New Button (HARIOM side)
                - Sales => Sales invoice => Service Invoice => Ag Rental Button (HARIOM side)
                - Finance => Purchase Invoice => Service Purchase Ag Po => Ag Rental Button (SRF side)
                - Master => Material => Rental Items (Service Material)
                - Production => Procution Plan => Packing Details (SRF side)
                - Production => Procution Plan => Packing Details Amend (SRF side)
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
1. HO_ENT_ERP_LIVE..MST_CUST_SUPP_ITEM = BARCODE_DATA	nvarchar(100)	Checked
2. HO_ENT_ERP_LIVE..TRN_ACCT_MAT_H = 
                                        A. IS_PRINT	int	Checked
                                        B. PACKING_STATUS_CODE	int	Checked
3. MST_RENTAL_ITEM = REF_MAT_CODE	int	Checked (ERP_MASTERS, HARIOM_MASTERS)
4. TRN_PO_MAT_I = RENTAL_MAT_CODE	int	Checked (SRF_ERP, HO_ENT_ERP_LIVE)
5. TRN_MAT_I_SALE = RENTAL_MAT_CODE	int	Checked (SRF_ERP, HO_ENT_ERP_LIVE)
6. TRN_MAT_I_PURCHASE = RENTAL_MAT_CODE	int	Checked (SRF_ERP, HO_ENT_ERP_LIVE)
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
                - ServicePurchaseAgPo (Creates = 2) : [PendingRentalPurchaseInvoiceList, CreateAgRentalServiceInvoice]
                - ServicePurchaseAgPo (Changes = 4) : [Approve, Edit, Delete, Details]
                - PackingDetails (Changes = 5) : [Index,  Create , Edit, Delete, Details]
                - PackingDetailsAmend (Changes = 4) : [Index,  Create , Delete, Details]
```  
## E. Git
```yml
Push Date   : 
```  
Rework:
- 1. PackingDetailsIBom Popup(rental = 1) changed to MST_RENTAL_ITEMS
- 2. After doing Sales invoice Rental module its Shifted to Service invoice
- 3. After Done all 4 Menus, Added Service Material to MST_RENTAL_ITEM & implemented in all 5 Menus (Middle page, save, edit, delete, details and all)
- 4. PackingDetails & PackingDetailsAmend Rental Materials module added
----------------------------------------------------------------------------------------------------  