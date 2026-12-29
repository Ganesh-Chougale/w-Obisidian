## 1. `Procurement => Purchase Order => Rental Po Order (SRF side)`
```sql
sp_trn_no 101262770112000009
```   
```sql
SELECT * FROM TRN_PO_H WHERE TRN_NO = 101262770112000009
SELECT * FROM TRN_PO_MAT_I WHERE TRN_NO = 101262770112000009
SELECT * FROM TRN_PO_TAX WHERE TRN_NO = 101262770112000009
```   

## 2. `Sales => Orders => Service Order => Rental Button (New Middle page, HARIOM side)`
```sql
sp_trn_no 101262790116000001
```   
```sql
SELECT * FROM TRN_ATTACHMENT WHERE TRN_NO = 101262790116000001
SELECT * FROM TRN_PO_H WHERE TRN_NO = 101262790116000001
SELECT * FROM TRN_PO_MAT_I WHERE TRN_NO = 101262790116000001
SELECT * FROM TRN_PO_TAX WHERE TRN_NO = 101262790116000001
```   
- middle page source
```sql
SP_HARI_OM_RENTAL_ORDER_LIST
```   

```sql
RENTAL_SERVICE_MAT_CODE
``` 
```csharp
public int RENTAL_SERVICE_MAT_CODE { get; set; }
public int RentalServiceMatCode { get; set; }
```    
```csharp
List<MaterialsEntity> servMatList = await MaterialsService.GetMaterialFillList(dtoList.Select(x => x.RENTAL_SERVICE_MAT_CODE).ToList());
```  
```csharp
join servMat in servMatList
on objDto.RENTAL_SERVICE_MAT_CODE equals servMat.MaterialCode
into smList
from servMatObj in smList.DefaultIfEmpty()
```  
```html
<b>@item.MappedMaterialName</b>
<hr style="margin:0px;" />
@item.RentalServiceMatName
<input id="ServiceCode@(row_num)" type="hidden" value="@item.RentalServiceMatCode" />
<input id='ItemCode@(row_num)' type='hidden' value='@item.MappedMaterialCode'>
```  
```js
matcode = $(this).find("[id^=ServiceCode]").val();
itemCode = $(this).find("[id^=ItemCode]").val();
```  

```js
if(!matcode || matcode.trim() === "") {
    customWarning("", "Service Material", "Rental Service Material is not mapped", "#C46A69", 3000)
    return false;
}
```  
```js
MatIs.push({
    MaterialCode: matcode,
    RentalMatCode: itemCode})
```  
```csharp
public int RENTAL_MAT_CODE { get; set; }
public int RentalMatCode { get; set; }
```  

## 3. `Procurement => Purchase Order => Rental Po Order => New Button (HARIOM side)`  
```sql
sp_trn_no 101262770112000001
```   
```sql
SELECT * FROM TRN_PO_H WHERE TRN_NO = 101262770112000001
SELECT * FROM TRN_PO_MAT_I WHERE TRN_NO = 101262770112000001
SELECT * FROM TRN_PO_TAX WHERE TRN_NO = 101262770112000001
```   
```sql
RENTAL_SERVICE_MAT_CODE
``` 
```csharp
public int RENTAL_SERVICE_MAT_CODE { get; set; }
public int RentalServiceMatCode { get; set; }
```   
```csharp
List<MaterialsEntity> servMatList = await MaterialsService.GetMaterialFillList(dtoList.Select(x => x.RENTAL_SERVICE_MAT_CODE).ToList());
```  
```csharp
join servMat in servMatList
on objDto.RENTAL_SERVICE_MAT_CODE equals servMat.MaterialCode
into smList
from servMatObj in smList.DefaultIfEmpty()
```  
```csharp
<b>@mati.RentalMatName</b>
<hr style="margin:0px;" />
@mati.MaterialName
<input id='ItemCode@(cost_row_num)' type='hidden' value='@mati.RentalMatCode'>
<input id="ServiceCode@(cost_row_num)" type="hidden" value="@mati.MaterialCode" />
```  
```js
matcode = $(this).find("[id^=ServiceCode]").val();
itemCode = $(this).find("[id^=ItemCode]").val();
```  

```js
if(!matcode || matcode.trim() === "") {
    customWarning("", "Service Material", "Rental Service Material is not mapped", "#C46A69", 3000)
    return false;
}
```  
```js
MatIs.push({
    MaterialCode: matcode,
    RentalMatCode: itemCode})
```  

```js
    function customWarning(p_focus_id, p_title, p_description, p_color, p_time_in_ms) {
        $(p_focus_id).focus();
        $.smallBox({
            title: p_title,
            content: p_description,
            color: p_color,
            timeout: p_time_in_ms
        });
    }
```  
```csharp
List<MaterialsEntity> matList = await MaterialsService.GetMaterialFillList(dtoList.Select(x => x.MATERIAL_CODE).ToList());
```  

## 4. `Sales => Sales invoice => Service Invoice => Ag Rental Button (HARIOM side)`
```sql
sp_trn_no 101262790411000001
```   
```sql
SELECT * FROM TRN_ACCT_MAT_H WHERE TRN_NO = 101262790411000001
SELECT * FROM TRN_ACCT_MAT_I_EXCISE WHERE TRN_NO = 101262790411000001
SELECT * FROM TRN_ACCT_MAT_I_TAX WHERE TRN_NO = 101262790411000001
SELECT * FROM TRN_ACCT_OUT_STAND_I WHERE TRN_NO = 101262790411000001
SELECT * FROM TRN_ACCT_POST WHERE TRN_NO = 101262790411000001
SELECT * FROM TRN_MAT_I_SALE WHERE TRN_NO = 101262790411000001
SELECT * FROM TRN_TAX_DETAILS WHERE TRN_NO = 101262790411000001
SELECT * FROM TRN_ACCT_MAT_I_EXCISE WHERE REF_TRN_NO = 101262790411000001
SELECT * FROM TRN_ACCT_OUT_STAND_I WHERE REF_TRN_NO = 101262790411000001
```   
```cs
public int RENTAL_MAT_CODE { get; set; }
public string RENTAL_MAT_NAME { get; set; }
public int SERVICE_MAT_CODE { get; set; }
public int RentalMatCode { get; set; }
public string RentalMatName { get; set; }
public int ServiceMatCode { get; set; }
public string ServiceMatName { get; set; }
```   
```csharp
List<MaterialsEntity> servMatList = await MaterialsService.GetMaterialFillList(dtoList.Select(x => x.SERVICE_MAT_CODE).ToList());
```  
```csharp
join servMat in servMatList
on dtoObj.SERVICE_MAT_CODE equals servMat.MaterialCode
into smList
from servMatObj in smList.DefaultIfEmpty()
```  
```csharp
<b>@item.RentalMatName</b>
<hr style="margin:0px;" />
@item.ServiceMatName
<input id='ItemCode@(cost_row_num)' type='hidden' value='@item.RentalMatCode'>
<input id="ServiceCode@(cost_row_num)" type="hidden" value="@item.ServiceMatCode" />
```   
```csharp
<b>@itm.RentalMatName</b>
<hr style="margin:0px;" />
@itm.ServiceMatName
<input id='ItemCode@(row_num)' type='hidden' value='@itm.RentalMatCode'>
<input id="ServiceCode@(row_num)" type="hidden" value="@itm.ServiceMatCode" />
```   
## 5. `Finance => Purchase Invoice => Service Purchase Ag Po => Ag Rental Button (SRF side)`
```sql
sp_trn_no 101262720612120001
```   
```sql
SELECT * FROM TRN_ACCT_MAT_H WHERE TRN_NO = 101262720612120001
SELECT * FROM TRN_ACCT_MAT_I_TAX WHERE TRN_NO = 101262720612120001
SELECT * FROM TRN_ACCT_OUT_STAND_I WHERE TRN_NO = 101262720612120001
SELECT * FROM TRN_ACCT_POST WHERE TRN_NO = 101262720612120001
SELECT * FROM TRN_MAT_I_PURCHASE WHERE TRN_NO = 101262720612120001
SELECT * FROM TRN_TAX_DETAILS WHERE TRN_NO = 101262720612120001
SELECT * FROM TRN_ACCT_OUT_STAND_I WHERE REF_TRN_NO = 101262720612120001
```   
```csharp
public int RENTAL_MAT_CODE { get; set; }
public string RENTAL_MAT_NAME { get; set; }
public int SERVICE_MAT_CODE { get; set; }

public int RentalMatCode { get; set; }
public string RentalMatName { get; set; }
public int ServiceMatCode { get; set; }
public string ServiceMatName { get; set; }
```  

