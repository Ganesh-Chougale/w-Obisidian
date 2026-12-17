```csharp
            Switch _objSwitch = await Switch.GetExistingAsync(201);
            int IsRentalBtn = _objSwitch.SwitchStatus;
            ViewBag.IsRentalBtn = IsRentalBtn;
```  

```csharp
<div class="pull-left" style="margin-right: 15px;">
    <div class="dropdown">

        <button class="btn btn-primary dropdown-toggle" type="button" data-toggle="dropdown">
            Select Option <span class="caret"></span>
        </button>

        <ul class="dropdown-menu dropdown-menu-left" style="background-color: #275b89;">
            <li>
                <a style="text-align:left;color:white;" href="/Sales/ServiceOrderAmend/OrderList" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true">
                    <i class="fa fa-lg fa-fw fa-sticky-note"></i>
                    New
                </a>
            </li>
            <li>
                <a style="text-align:left;color:white;" id="btnCrm" href="/Sales/ServiceOrderAmend/SoOrderList" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true">
                    <i class="fa fa-lg fa-fw fa-sticky-note"></i>
                    Intercompany
                </a>
            </li>
            @if (IsRentalBtn == 1)
            {
                <li>
                    <a style="text-align:left;color:white;" id="btnRental" href="/Sales/ServiceOrderAmend/ServiceRentalOrderList" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true">
                        <i class="fa fa-lg fa-fw fa-sticky-note"></i>
                        Rental
                    </a>
                </li>
            }
        </ul>
    </div>
</div>
```  

```csharp
                                <div class="pull-left">
                                    <a class="btn btn-primary" href="/Sales/ServiceOrderAmend/OrderList" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true">
                                        <i class="fa fa-lg fa-fw fa-sticky-note"></i>
                                        New
                                    </a>
                                    <a class="btn btn-primary" id="btnCrm" href="/Sales/ServiceOrderAmend/SoOrderList" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true">
                                        <i class="fa fa-lg fa-fw fa-sticky-note"></i>
                                        Intercompany
                                    </a>
                                    <a class="btn btn-warning" id="btnPrint" href="javascript:void(0);">
                                        <i class="fa fa-lg fa-fw fa-print"></i>
                                        Print
                                    </a>
                                </div>
```  