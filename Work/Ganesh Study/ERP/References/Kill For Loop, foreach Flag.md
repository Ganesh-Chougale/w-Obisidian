```csharp
var isMaterialMapped = true;
var matcode;
```  
```csharp
$('#tblMaterials >tbody >tr').each(function () {

    matcode = $(this).find("[id^=ServiceCode]").val();

    if (!matcode || matcode.trim() === "") {
        customWarning("", "Service Material", "Rental Service Material is not mapped", "#C46A69", 3000);
        isMaterialMapped = false;
        return false;
    }
})
```  
```csharp
// After table .each()
if (!isMaterialMapped) {
    return false;
}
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