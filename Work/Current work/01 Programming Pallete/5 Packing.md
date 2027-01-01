## 1. Create Page
```csharp
<section id="HeaderLine" style="display: flex; gap: 15px; width: 100%; margin-bottom:10px;">

    <div style="width:25%;">
        <h3 style="font-weight:800;color: #720102;">2. PACKING MATERIALS (BOM DETAILS)</h3>
    </div>

    <div style="width:25%; display: flex; align-items: center; min-height: 50px;">
        <div style="width:100%;">
            <select id="ddlOrderType" style="width:100%;">
                <option value="none">Select Order Type</option>
                <option value="0">Rental</option>
                <option value="1">Purchase</option>
            </select>
        </div>
    </div>

    <div id="MatDropdown" style="width:40%; display: flex; align-items: center; min-height: 50px;">
        <div style="width:100%; display: flex; align-items: center; min-height: 50px;">
            <label class="input" style="width: 100%; margin: 0 10px;">
                <input style="width: 100%;" type="text" id="autoFillinputMatName" name="autoFillinputMatName" class="form-control input-xs" placeholder="Material Name" />
                <input type="hidden" id="aFhfMatCode" name="aFhfMatCode" />
            </label>
        </div>
        <div style="width:25%; display: flex; align-items: center; min-height: 50px;">
            <button onclick="handleAddRow()" style="background-color:#720102; width:150px; color:white; padding:3px; font-weight:700;"> <i class="fa fa-plus"></i> Add Material </button>
        </div>
    </div>

</section>
```  

```csharp
    // $(document).ready(function () {
        
        $("#MatDropdown").hide();
        $("#ddlOrderType").select2();

    // });

    $(document).off("change", "#ddlOrderType").on("change", "#ddlOrderType", function () {
        $("#MatDropdown").show();
    });
```  

```js
// bofore row generation
var OrderType = $("#ddlOrderType").val();
var bomTypeText = ""
if (OrderType == 0) {
    bomTypeText = "Rental";
} else if (OrderType == 1) {
    bomTypeText = "Purchase";
} else {
    customWarning("#ddlOrderType", "Order Type", "Order Type must be either Rental or Purchase.", "#C46A69", 3000);
    return;
}
```  
```js
<td style="text-align: center;">
    <b>${bomTypeText}</b>
    <input type="hidden" class ="bomType" value="${OrderType}" />
</td>
```  

```js
    $("#autoFillinputMatName").autocomplete({

        minLength: 3,
        source: function (request, response) {

            var OrderType = $("#ddlOrderType").val();
            var urlString = ""
            if (OrderType == 0) {
                urlString = "PackingDetails/GetRentalMaterialAutoFill";
            } else if (OrderType == 1) {
                urlString = "PackingDetails/GetPurchaseMaterialAutoFill";
            } else {
                customWarning("#ddlOrderType", "Order Type", "Order Type must be either Rental or Purchase.", "#C46A69", 3000);
                return;
            }

            $.ajax({
                url: urlString,
                type: "POST",
                dataType: "json",
                data: {
                    searchString: request.term
                },
                success: function (data) {

                    dontBlock = false;

                    let items = [];
                    let map = {};

                    $.each(data, function (i, item) {
                        map[item.MaterialName] = {
                            id: item.MaterialCode,
                            name: item.MaterialName
                        };
                        items.push(item.MaterialName);
                    });
                    window.materialMap = map;
                    response(items);
                    $(".dropdown-menu").css("height", "auto");
                },

                error: function (response) {
                    dontBlock = false;
                    alert(response.responseText);
                }
            });
        },

        select: function (event, ui) {
            $("#aFhfMatCode").val(
                window.materialMap[ui.item.value].id
            );
            $("#autoFillinputMatName").val(
                window.materialMap[ui.item.value].name
            );
            //ItemSelect();
        }
    });
```  

```js
    // function handleAddRow() {

        var OrderType = $("#ddlOrderType").val();
        var urlString = ""
        if (OrderType == 0) {
            urlString = "PackingDetails/GetRentalCreateRowData?intMaterialCode=" + encodeURIComponent(materialCode);;
        } else if (OrderType == 1) {
            urlString = "PackingDetails/GetPurchaseCreateRowData?intMaterialCode=" + encodeURIComponent(materialCode);;
        } else {
            customWarning("#ddlOrderType", "Order Type", "Order Type must be either Rental or Purchase.", "#C46A69", 3000);
            return;
        }
    // }
```  

## 2. Edit Page
```csharp
                List<PackingDetailsIBom> IBomList = (dtoObj.MATERIAL_CODE.ToString().Length > 8)
                                                ? await PackingDetailsIBom.GetTrnNoWiseData(TrnNo, AmendNo)
                                                : await PackingDetailsIBom.GetTrnNoWiseRentalData(TrnNo, AmendNo);
```  

```csharp
<th style="width: 7%; text-align: center;">Cost/Piece (₹)</th>
<th style="width: 7%; text-align: center;">Action</th>
```  
```csharp
<td style="text-align: center;">
    <button type="button" class="btn btn-danger btn-xs" onclick="DeleteRow(this)">
        <i class="fa fa-trash"></i>
    </button>
</td>
```  
```csharp
function DeleteRow(button) {
    $(button).closest("tr").remove();
    refreshSrNo();
    calculateTotalPackingCost();
}
```  