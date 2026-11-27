Remove Rental UI from sales order & shift it to service order
1. add dropdown instead of new button
it will have
- New
- Intercompany
- Rental

SalesOrder = ServiceOrder
CreateHoRentalSellOrder = CreateHoRentalServiceOrder


2. while saving trn sub type will be 11

3. purchase details rental/purchase will not be selected each material wise, instead it will be defined as once at top
