```csharp
GetSaleOrderDetail
```  

```csharp
            <input type="hidden" id="hfSaleOrder" value="0" />
            <input type="hidden" id="hfSaleOrderAmend" value="" />
            <input type="hidden" id="hfSaleOrderDate" value="0" />
```  
```csharp
                    PoNo: $("#hfSaleOrder").val(),
                    PoAmendNo: $("#hfSaleOrderAmend").val(),
                    PoDate: $("#hfSaleOrderDate").val(),
```  
```csharp
fillGrid

                $("#hfSaleOrder").val(data.SoTrnNo);
                $("#hfSaleOrderAmend").val(data.AmendNo);
                $('#hfSaleOrderDate').val(data.TrnDate);

```  

```csharp
                    PoNo = (dtoTrnPoH.PARTY_PO_NO != null ? (dtoTrnPoH.PARTY_PO_NO.Length == 18 && long.TryParse(dtoTrnPoH.PARTY_PO_NO, out result) == true ? dtoTrnPoH.PARTY_PO_NO.Substring(dtoTrnPoH.PARTY_PO_NO.Length - 6) : dtoTrnPoH.PARTY_PO_NO) : ""),


```  