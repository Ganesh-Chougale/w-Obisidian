```js

function stockCheck(obj) {

    var $row = $(obj).closest('tr');
    var qty = parseFloat($(obj).val()) || 0;
    var stock = parseFloat($row.find("[id^=PendQuantity]").val()) || 0;
    var rate = parseFloat($row.find("[id^=Rate]").val()) || 0;
    var per = parseFloat($row.find("[id^=RatePer]").val()) || 0;
    var amount = 0;

    if (qty > 0 && per > 0) {

        if (parseInt($('#hfpotype').val()) == 101 && qty > stock) {
            amount = 0;
            $.smallBox({
                title: "Quantity",
                content: "Quantity cannot exceed pending quantity.",
                color: "#C46A69",
                timeout: 3000
            });
        }
        else {
            amount = (rate / per) * qty;
        }
    }
    $row.find("[id^=Amount]").val(amount.toFixed(2));
    calculateSum();
}

```  

```js

    function stockCheck(obj) {

       var stock = 0;
       var id = '#' + obj.id;

       var grn_qty = $(id).parent().parent().parent().find("[id^=Qty]").val();
       var stock = $(id).parent().parent().parent().find('td:eq(5)').html();
       var rate = $(id).parent().parent().parent().find('td:eq(3)').html();
       var per = $(id).parent().parent().parent().find('td:eq(4)').html();

       $(id).parent().parent().parent().find("[id^=lblAmt]").html("0")
       if (parseFloat(grn_qty) > 0 && parseInt($('#hfpotype').val()) == 101) {
           if (parseFloat(grn_qty) > parseFloat(stock)) {
               //$.smallBox({
               //    content: "Input Qty Should Not Be Greater Than PO Qty",
               //    color: "#C46A69",
               //    timeout: 3000,
               //});
               //$(id).val(0);
               //$(id).focus();
               //$(id).select();
           }
           else {
               var amount = (parseFloat(rate) / parseFloat(per)) * parseFloat(grn_qty);
               $(id).parent().parent().parent().find("[id^=Amount]").val(amount.toFixed(2));
           }
       } else {
           var amount = (parseFloat(rate) / parseFloat(per)) * parseFloat(grn_qty);
           $(id).parent().parent().parent().find("[id^=Amount]").val(amount.toFixed(2));
       }
       calculateSum();
    }
```  