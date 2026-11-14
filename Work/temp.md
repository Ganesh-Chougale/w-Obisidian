```csharp
string customerName = _objSalesOrder.CustomerName;
ViewData["customerName"] = customerName;
string combinedGlAcNo = _objSalesOrder.SubGlAcNo + "|" + _objSalesOrder.GlAcNo;
ViewData["combinedGlAcNo"] = combinedGlAcNo;
```  
```cs
string customerName = ViewData["customerName"] as string;
string combinedGlAcNo = ViewData["combinedGlAcNo"] as string;
```  
```csharp
<label class="select">
    <select id="ddlCustomer" style="width:100%" disabled="disabled">
        <option value="@combinedGlAcNo" selected="selected">
            @customerName
        </option>
    </select>
</label>
```  
```js
//$('#ddlCustomer').select2().select2('val', custcode);
```  
```js
subglacno = customer.split("|")[0];
glacno = customer.split("|")[1];
```  