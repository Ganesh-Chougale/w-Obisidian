# Data-Field Attribute:
Avoid using `eq(index)` to access table columns because changing the column sequence can break JavaScript functionality. Use `data-field` attributes to identify columns by their purpose.

### ❌ Wrong Implementation:
```html
<td>Cement</td>
<td><input type="hidden" value="MAT001" /></td>
```
```js
// jQuery
var materialName = currentSupplierRow.find("td:eq(0)").text().trim();
var materialCode = currentSupplierRow.find("td:eq(1) input").val();
```

### ✅ Right Implementation:
```html
<td data-field="materialName">Cement</td>
<td data-field="materialCode">
    <input type="hidden" value="MAT001" />
</td>
```
```js
// jQuery
var materialName = currentSupplierRow.find('[data-field="materialName"]').text().trim();
var materialCode = currentSupplierRow.find('[data-field="materialCode"] input[type="hidden"]').val();
```
- `Principle`: Never depend on column sequence; identify elements by their purpose.


# Best approach.
### 1. cshtml file — Hidden Input

```html
<input type="hidden" id="hfMaterial" value="@materialCode"

       data-matname="@materialName"
       data-matcode="@materialCode"
       data-trnno="@trnNo"
       data-supplierid="@supplierId"
       data-category="@category" 
/>
```

### 2. jQuery — Retrieve All 5 Data Attributes
```js
// var matCode = $("#hfMaterial").val(); // using usual way 

var material = $("#hfMaterial");

var matName = material.attr("data-matname");
var matCode = material.attr("data-matcode");
var trnNo = material.attr("data-trnno");
var supplierId = material.attr("data-supplierid");
var category = material.attr("data-category");
```