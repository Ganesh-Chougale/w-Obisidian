```csharp
@model IEnumerable<ZanvarGroup.Erp.Business.Transactions.Sales.ServiceInvoice>
@using ZanvarGroup.Erp.Business.Masters
@using ZanvarGroup.Erp.Business.Entities.Masters
@{
    List<Branch> branch = ViewData["branch"] as List<Branch>;
    List<AccountSubGlEntity> customer = ViewData["customer"] as List<AccountSubGlEntity>;
    List<SalesClassification> salesclass = ViewData["salesclass"] as List<SalesClassification>;
    List<Formula> formula = ViewData["formula"] as List<Formula>;
    List<DispatchMode> despatchmode = ViewData["dispatchMode"] as List<DispatchMode>;

    List<OrderPerson> lstorderperson = ViewData["orderperson"] as List<OrderPerson>;
    List<BillResponsiblePerson> lstbillperson = ViewData["billperson"] as List<BillResponsiblePerson>;

    int trdCheck = Convert.ToInt32(ViewData["isTrading"]);
    int finishStage = Convert.ToInt32(ViewData["finishStage"]);
    int stockCheck = Convert.ToInt32(ViewData["stockCheck"]);
    var jsonwipstage = ViewBag.wipstage;
    var jsonaccount = ViewBag.account;
    string curr_date = ViewData["currentdate"] as string;
    int? trandays = ViewData["trandays"] as Nullable<int>;
}
<div id="content">
    <div>
        <article class="col-sm-12 col-md-12 col-lg-12">
            <input type="hidden" id="hfSaleOrder" value="0" />
            <input type="hidden" id="hfSaleOrderAmend" value="" />
            <input type="hidden" id="hfSaleOrderDate" value="0" />
            <input type="hidden" id="hfConsignee" value="0" />
            <input type="hidden" id="hfPoType" value="0" />
            <input type="hidden" id="hfFinishStage" value="@finishStage" />
            <input type="hidden" id="hfStockCheck" value="0" />
            <input type="hidden" id="isNetRoundRequired" value="" />
            <input type="hidden" id="isExciseRoundRequired" value="" />
            <input type="hidden" id="isVatRoundRequired" value="" />
            <input type="hidden" id="hfCostCenter" value="0" />
            <input type="hidden" id="hfRefNo" value="" />
            <input type="hidden" id="hfRefDate" value="" />
            <div class="jarviswidget jarviswidget-color-blueDark" id="wid-id-3" data-widget-colorbutton="false" data-widget-editbutton="false" data-widget-custombutton="false">
                <header>
                    <span class="widget-icon"> <i class="fa fa-edit"></i> </span>
                    <h2>Create Service Invoice</h2>
                </header>
                @Html.AntiForgeryToken()
                @Html.ValidationBootstrap()
                <div>
                    <div class="widget-body no-padding">
                        <form method="POST" id="ServiceInvoice-form" class="smart-form client-form">
                            <fieldset>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Sale Order No</label>
                                        </div>
                                        <div class="col-md-4">
                                            <label class="label-info" id="lblSaleOrderNo"></label>
                                        </div>
                                        <div class="col-md-1">
                                        </div>
                                        <div class="col-md-2">
                                            <a class="btn btn-primary btn-add" href="javascript:void(0);" id="posearch" data-toggle="modal" data-target="#myModal">
                                                <i class="fa fa-lg fa-fw fa-search"></i>
                                                Help
                                            </a>
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Date</label>
                                        </div>
                                        <div class="col-md-3">
                                            <div class="input-group">
                                                <label class="input">
                                                    <input class="form-control input-xs " id="TranDate" name="TranDate" type="text" value="@curr_date">
                                                    <b class="tooltip tooltip-top-right">
                                                        <i class="fa fa-warning txt-color-teal"></i>
                                                        Please Select Date
                                                    </b>
                                                </label>
                                                <span class="input-group-addon"><i class="fa fa-calendar"></i></span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-2">
                                    </div>
                                    <div class="col-md-4">
                                        <div class="col-md-4">
                                            <label class="label">Branch Name</label>
                                        </div>
                                        <div class="col-md-4">
                                            <label class="select">
                                                <select name="ddlUnit" id="ddlUnit" style="width:100%">
                                                    @foreach (Branch _branch in branch)
                                                    {
                                                        <option value="@_branch.BranchCode">@_branch.LongName</option>
                                                    }
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Customer Name</label>
                                        </div>
                                        <div class="col-md-9">
                                            <label class="select">
                                                <select name="ddlCustomer" id="ddlCustomer" style="width:100%" disabled="disabled">
                                                    @foreach (AccountSubGlEntity cust in customer)
                                                    {
                                                        <option value="@cust.SubGlAcNo|@cust.GlAcNo|@cust.NetAmtRound|@cust.VatRound|@cust.ExciseServiceRound">@cust.LongName</option>
                                                    }
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-2">
                                    </div>
                                    <div class="col-md-4">
                                        <div class="col-md-4">
                                            <label class="label">PO Type</label>
                                        </div>
                                        <div class="col-md-4">
                                            <label class="input">
                                                <label class="label-info" id="lblPoType">
                                                </label>
                                            </label>
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">GST No</label>
                                        </div>
                                        <div class="col-md-5">
                                            <label class='label-info' id="GstNo">@ViewData["GstIn"]</label>
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">PO No</label>
                                        </div>
                                        <div class="col-md-5">
                                            <label class="label-info" id="lblSoNo">
                                            </label>
                                        </div>
                                    </div>
                                </section>

                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Party PO No</label>
                                        </div>
                                        <div class="col-md-8">
                                            <div class="col-md-5">
                                                <div class="input-group">
                                                    <label class="input">
                                                        <input class="form-control input-xs " id="PoNo" name="PoNo" type="text" maxlength="20" value="">
                                                        <b class="tooltip tooltip-top-right">
                                                            <i class="fa fa-warning txt-color-teal"></i>
                                                            Please Input PO No.
                                                        </b>
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-2">
                                    </div>
                                    <div class="col-md-4">
                                        <div class="col-md-4">
                                            <label class="label">Party PO Date</label>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="input-group">
                                                <label class="input">
                                                    <input class="form-control input-xs " id="PoDate" name="PoDate" type="text" value="">
                                                    <b class="tooltip tooltip-top-right">
                                                        <i class="fa fa-warning txt-color-teal"></i>
                                                        Please Select Date
                                                    </b>
                                                </label>
                                                <span class="input-group-addon"><i class="fa fa-calendar"></i></span>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Cost Center</label>
                                        </div>
                                        <div class="col-md-9">
                                            <label class="input">
                                                <input class="form-control input-xs" id="txtMainCostCenter" name="txtMainCostCenter" placeholder="Cost Center Name" type="text" autocomplete="off">
                                                <b class="tooltip tooltip-top-right">
                                                    <i class="fa fa-warning txt-color-teal"></i>
                                                    Please Enter Cost Center Name
                                                </b>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-2">
                                    </div>
                                </section>
                                <section class="col-md-12" id="secPerson">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Order Person</label>
                                        </div>
                                        <div class="col-md-6">
                                            <label class="select">
                                                <select name="BankExpGlAcNo" id="BankExpGlAcNo" style="width:100%">
                                                    <option value="0"></option>
                                                    @foreach (OrderPerson _odrper in lstorderperson)
                                                    {
                                                        <option value="@_odrper.Code">@_odrper.Name</option>
                                                    }
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-2">
                                    </div>
                                    <div class="col-md-4">
                                        <div class="col-md-4">
                                            <label class="label">Bill Responsible Person</label>
                                        </div>
                                        <div class="col-md-8">
                                            <label class="select">
                                                <select name="BankExpSubGlAcNo" id="BankExpSubGlAcNo" style="width:100%">
                                                    <option value="0"></option>
                                                    @foreach (BillResponsiblePerson _billper in lstbillperson)
                                                    {
                                                        <option value="@_billper.Code">@_billper.Name</option>
                                                    }
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <table class="table table-striped table-bordered" id="tblMaterials">
                                        <thead>
                                            <tr>
                                                <th width="05%" class="text-center">Sr.No.</th>
                                                <th width="43%">Material Name</th>
                                                <th width="07%" class="text-center">Stock</th>
                                                <th width="05%" class="text-center">UOM</th>
                                                <th width="06%" class="text-center">Rate</th>
                                                <th width="04%" class="text-center">/Per</th>
                                                <th width="05%" class="text-center">Disc%</th>
                                                <th width="10%" class="text-center">Quantity</th>
                                                <th width="15%" class="text-center">Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td colspan="08"></td>
                                                <td>
                                                    <label class="input">
                                                        <input class="form-control text-right" disabled="disabled" value="0.00" id="transaction" type="text"><b class="tooltip tooltip-top-right"><i class="fa fa-warning txt-color-teal"></i>Total Qty</b>
                                                    </label>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-12">
                                        <hr style="background-color:cadetblue;height: 1px" />
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-9">
                                        <div class="col-md-2">
                                            <label class="label">Formula</label>
                                        </div>
                                        <div class="col-md-10">
                                            <label class="select">
                                                <select name="Formula" id="Formula" style="width:100%" disabled="disabled">
                                                    @foreach (Formula form in formula)
                                                    {
                                                        <option value="@form.Code">  @form.FormulaName</option>
                                                    }
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-3">
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-12">
                                        <div id="matrix">
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-12">
                                        <hr style="background-color:cadetblue;height: 1px" />
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Credit Days</label>
                                        </div>
                                        <div class="col-md-2">
                                            <div class="input-group">
                                                <label class="input">
                                                    <input class="form-control input-xs " id="CreditDays" name="CreditDays" type="text" maxlength="40" onblur="calDueDate()" value="">
                                                    <b class="tooltip tooltip-top-right">
                                                        <i class="fa fa-warning txt-color-teal"></i>
                                                        Please Input Credit Days.
                                                    </b>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-1">
                                    </div>
                                    <div class="col-md-5">
                                        <div class="col-md-4">
                                            <label class="label">Due Date</label>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="input-group">
                                                <label class="input">
                                                    <input class="form-control input-xs " id="DueDate" name="DueDate" type="text" value="">
                                                    <b class="tooltip tooltip-top-right">
                                                        <i class="fa fa-warning txt-color-teal"></i>
                                                        Please Select Date
                                                    </b>
                                                </label>
                                                <span class="input-group-addon"><i class="fa fa-calendar"></i></span>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Packed In</label>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="input-group">
                                                <label class="input">
                                                    <input class="form-control input-xs " id="PackedIn" name="PackedIn" type="text" maxlength="40" value="">
                                                    <b class="tooltip tooltip-top-right">
                                                        <i class="fa fa-warning txt-color-teal"></i>
                                                        Please Input Packed In.
                                                    </b>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-1">
                                    </div>
                                    <div class="col-md-5">
                                        <div class="col-md-4">
                                            <label class="label">No Of Boxes</label>
                                        </div>
                                        <div class="col-md-2">
                                            <label class="input">
                                                <input class="form-control input-xs " id="NoOfBoxes" name="NoOfBoxes" type="text" value="">
                                                <b class="tooltip tooltip-top-right">
                                                    <i class="fa fa-warning txt-color-teal"></i>
                                                    Please Input No Of Boxes.
                                                </b>
                                            </label>
                                        </div>
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Frieght</label>
                                        </div>
                                        <div class="col-md-4">
                                            <label class="select">
                                                <select name="drpFrieght" id="drpFrieght" style="width:90%">
                                                    <option Value="1"> By Us </option>
                                                    <option Value="2"> By Them </option>
                                                    <option Value="3"> Not Applicable </option>
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-1">
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-6">
                                        <div class="col-md-3">
                                            <label class="label">Mode of Dispatch</label>
                                        </div>
                                        <div class="col-md-3">
                                            <label class="select">
                                                <select name="ddlDespMode" id="ddlDespMode" style="width:100%">
                                                    @foreach (DispatchMode despmod in despatchmode)
                                                    {
                                                        <option value="@despmod.Code">@despmod.Name</option>
                                                    }
                                                </select>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-1">
                                    </div>
                                </section>
                                <section class="col-md-12">
                                    <div class="col-md-9">
                                        <div class="col-md-2">
                                            <label class="label">Remark</label>
                                        </div>
                                        <div class="col-md-10">
                                            <label class="textarea">
                                                <textarea class="form-control input-xs " id="Narration" rows="2" type="text" maxlength="500" placeholder='Remark'></textarea>
                                                <b class="tooltip tooltip-top-right">
                                                    <i class="fa fa-warning txt-color-teal"></i>
                                                    Input Remark
                                                </b>
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-md-3">
                                    </div>
                                </section>
                            </fieldset>
                            <footer>
                                <button type="submit" class="btn btn-success" id="save">
                                    <i class="fa fa-lg fa-fw fa-save"></i>
                                    Save
                                </button>
                                <a class="btn btn-primary" href="ServiceInvoice/index" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true">
                                    <i class="fa fa-lg fa-fw fa-reply"></i>
                                    Cancel
                                </a>
                            </footer>
                        </form>
                    </div>
                </div>
            </div>
        </article>
    </div>
</div>
<div class="modal fade" id="myModal" tabindex="-1" role="dialog" aria-labelledby="myModalLabel" aria-hidden="true">
    <div class="modal-dialog  modal-lg modal-margin">
        <div class="modal-content">
            <div class="modal-header">
                <button type="button" class="a-button-close" data-dismiss="modal" aria-hidden="true" onclick="reloadPendingApprovals()">
                    <i class="fa fa-lg fa-fw fa-close"></i>
                </button>
                <h4 class="modal-title" id="myModalLabel"><b>Sale Order</b></h4>
            </div>
            <div class="modal-body">
                <form class="form-horizontal">
                    <div class="row">
                        <div class="col-md-2">
                            <div class="form-group">
                                <label>Customer Name </label>
                            </div>
                        </div>
                        <div class="col-md-7">
                            <div class="form-group">
                                <div class="row">
                                    <label class="select col-md-12">
                                        <select name="ddlCust" id="ddlCust" style="width:100%"></select>
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3"></div>
                    </div>
                    <div class="row">
                        <div class="col-md-12" id="slimtest1" style="height:75vh;overflow-y:auto;padding-right:0 !important">
                            <table class="table table-striped table-bordered table-hover" id="tblPOList">
                                <thead>
                                    <tr>
                                        <th width="13%" class="text-center">Order No.</th>
                                        <th width="08%" class="text-center">Order Date</th>
                                        <th width="05%" class="text-center">Sr No</th>
                                        <th width="21%"> Material Name </th>
                                        <th width="08%" class="text-right">Rate</th>
                                        <th width="07%" class="text-right">Quantity</th>
                                        <th width="21%">Customer </th>
                                        <th width="10%" class="text-center">PO No.</th>
                                        <th width="08%" class="text-center">PO Date</th>
                                    </tr>
                                </thead>
                                <tbody></tbody>
                            </table>
                        </div>
                    </div>
                </form>
            </div>
        </div><!-- /.modal-content -->
    </div><!-- /.modal-dialog -->


    <div id="ErrorPopUp" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,.5); z-index:99999;">
        <div style="width:50%; margin:10% auto; background:white; border-radius:6px; overflow:hidden;">

            <div style="background:#092347; color:white; padding:10px; display:flex; justify-content:space-between;">
                <b>Message</b>
                <button type="button" onclick="closeErrorPopup()" style="border:0; background:none; color:white; font-size:20px; cursor:pointer;">&times;</button>
            </div>

            <pre id="ErrorPopupMessage" style="padding:15px; margin:0; white-space:pre-wrap; overflow-wrap:anywhere; max-height:65vh; overflow:auto;"></pre>

        </div>
    </div>
</div>
<script type="text/javascript">
    $(document).ready(function () {
        var form = $("#ServiceInvoice-form");
        $("#ddlUnit").select2();
        $("#ddlCustomer").select2();
        $("#ddlDespMode").select2();
        $("#drpFrieght").select2();
        $("#ddlExciseType").select2();
        $("#ddlOrderType").select2();
        $("#Formula").select2();
        $("#ddlSalesClass").select2();
        $("#ddlTransporter").select2();
        $("#BankExpGlAcNo").select2();
        $("#BankExpSubGlAcNo").select2();

        $(this).find('.modal-dialog').css({
            width: 'auto',
            height: 'auto',
            'max-height': '100%'
        });

        //   bindMatrix();
        $("#TranDate").datepicker({
            defaultDate: "+1w",
            changeMonth: true,
            numberOfMonths: 1,
            dateFormat: 'dd/mm/yy',
            prevText: '<i class="fa fa-chevron-left"></i>',
            nextText: '<i class="fa fa-chevron-right"></i>',
            minDate: '-' + @trandays + 'd',
            maxDate: '@curr_date',
            onClose: function (selectedDate) {
            }
        });

        $("#RefDate").datepicker({
            defaultDate: "+1w",
            changeMonth: true,
            numberOfMonths: 1,
            dateFormat: 'dd/mm/yy',
            prevText: '<i class="fa fa-chevron-left"></i>',
            nextText: '<i class="fa fa-chevron-right"></i>',
            onClose: function (selectedDate) {
            }
        });

        $("#PoDate").datepicker({
            defaultDate: "+1w",
            changeMonth: true,
            numberOfMonths: 1,
            dateFormat: 'dd/mm/yy',
            prevText: '<i class="fa fa-chevron-left"></i>',
            nextText: '<i class="fa fa-chevron-right"></i>',
            onClose: function (selectedDate) {
            }
        });

        $("#DueDate").datepicker({
            defaultDate: "+1w",
            changeMonth: true,
            numberOfMonths: 1,
            dateFormat: 'dd/mm/yy',
            prevText: '<i class="fa fa-chevron-left"></i>',
            nextText: '<i class="fa fa-chevron-right"></i>',
            onClose: function (selectedDate) {
            }
        });

        if ($("#hfTrading").val() == 1) {
            $("#secPerson").show();
        }

        $('#ddlCustomer').change(function (e) {
            var cust_account = $("#ddlCustomer").val();
            var net_round, exise_round, vat_round;

            if (cust_account != undefined) {
                net_round = cust_account.split("|")[2];
                vat_round = cust_account.split("|")[3];
                exise_round = cust_account.split("|")[4];
            }
            $("#isNetRoundRequired").val(net_round);
            $("#isExciseRoundRequired").val(exise_round);
            $("#isVatRoundRequired").val(vat_round);
            calDueDate();
        });

        form.validate({
            rules: {
                TranDate: {
                    required: true
                }
            },
            messages: {
                TranDate: {
                    required: 'Please enter date.'
                }
            },
            errorPlacement: function (error, element) {
                error.insertAfter(element.parent());
            }
        });

        $('#save').click(function (e) {
            if (form.valid()) {

                if(parseInt($("#CreditDays").val()) <= 0){
                    $.smallBox({
                        title: "Credit Days",
                        content: "Credit days must be greater than 0.",
                        color: "#C46A69",
                        timeout: 3000,
                    });
                    $('#CreditDays').focus();
                    return false;
                }

                var net_amount = $("[id^=TaxAmount]").last().val();
                var matrixTaxData = getMatrixTaxData();

                if ($('#tblMaterials >tbody >tr').length == 0) {
                    alert("Please add at least one material.");
                    $('#MatName').focus();
                    return false;
                }
                var subglacno, glacno, istestcert, tax_code, chaptercode, gstGlAcNo, isToolAdv, gstround, netround, gstnotapp;
                var customer = $("#ddlCustomer").val();
                var MatISale = [];
                var TaxDetails = [];

                if (customer != undefined) {
                    subglacno = customer.split("|")[0];
                    glacno = customer.split("|")[1];
                }

                if ($('#IsTestCert').is(":checked")) {
                    istestcert = 1;
                }
                else {
                    istestcert = 0;
                }

                if ($('#IsToolAdv').is(":checked")) {
                    isToolAdv = 1;
                }
                else {
                    isToolAdv = 0;
                }

                if ($('#gstround').is(":checked")) {
                    gstround = 1;
                }
                else {
                    gstround = 0;
                }
                if ($('#netround').is(":checked")) {
                    netround = 1;
                }
                else {
                    netround = 0;
                }
                if ($('#gstnotapp').is(":checked")) {
                    gstnotapp = 1;
                }
                else {
                    gstnotapp = 0;
                }

                var excisenot = 0;
                var excisein = 0;

                if ($('#creditnotavail').length) {
                    if ($('#creditnotavail').is(":checked")) {
                        excisenot = 1;
                    }
                }

                if ($('#includeinrate').length) {
                    if ($('#includeinrate').is(":checked")) {
                        excisein = 1;
                    }
                }

                var gstround = 0;
                var netround = 0;
                var gstnotapp = 0;
                if ($('#gstround').length) {
                    if ($('#gstround').is(":checked")) {
                        gstround = 1;
                    }
                }
                if ($('#netround').length) {
                    if ($('#netround').is(":checked")) {
                        netround = 1;
                    }
                }
                if ($('#gstnotapp').length) {
                    if ($('#gstnotapp').is(":checked")) {
                        gstnotapp = 1;
                    }
                }

                var i = 1;
                var j = 1;
                var matcode, uom, qty, rate, perrate, disc, amount, disrate, SubGlAcNo, GlAcNo, WipStageCode, HsnCode, RatePerKg, CastingWt, stock, srno;
                $('#tblMaterials >tbody >tr').each(function () {
                    if ($('#tblMaterials >tbody >tr').length !== i) {
                        matcode = $(this).find("[id^=MatCode]").val();
                        uom = $(this).find('td:eq(3)').html();
                        qty = $(this).find("[id^=Qty]").val();
                        rate = $(this).find("[id^=Rate]").val();
                        perrate = $(this).find("[id^=PerRate]").val();
                        disc = $(this).find("[id^=Disc]").val();
                        amount = $(this).find("[id^=Amount]").val();
                        disrate = $(this).find("[id^=DisRate]").val();
                        RatePerKg = $(this).find("[id^=RatePerKg]").val();
                        stock = $(this).find("[id^=Stock]").val();
                        srno = $(this).find("[id^=SrNo]").val();
                        GlAcNo = $(this).find("[id^=GlAcNo]").val();
                        SubGlAcNo = $(this).find("[id^=SubGlAcNo]").val();
                        if ((parseFloat(qty)) > 0) {
                            MatISale.push({ MaterialCode: matcode, MaterialUom: uom, Quantity: qty, Rate: rate, RatePer: perrate, DiscPer: disc, DiscRate: disrate, Amount: amount, RatePerKg: RatePerKg, CastingWt: CastingWt, StockQuantity: stock, SrNo: srno, GlAcNo: GlAcNo, SubGlAcNo: SubGlAcNo });
                        }
                        matcode = qty = rate = perrate = disc = amount = disrate = SubGlAcNo = GlAcNo = WipStageCode = HsnCode = RatePerKg = CastingWt = stock = 0;
                        uom = "";
                    }
                    i++;
                });

                matrixTaxData.forEach(function (item, index) {
                    if (item.TaxCode === "") {
                        item.TaxCode = 0;
                    }
                    if (isNaN(item.TaxPer)) {
                        item.TaxPer = 0;
                    }

                    if (item.PostingCode == 241) {
                        if (item.TaxCode != "") {
                            tax_code = item.TaxCode
                        }
                    }
                    if (item.PostingCode == 233) {
                        gstGlAcNo = item.SaleCgstGlAcno

                    }
                    if (item.PostingCode == 234) {
                        gstGlAcNo = item.SaleSgstGlAcno

                    }
                    if (item.PostingCode == 243) {
                        gstGlAcNo = item.SaleIgstGlAcno
                    }
                    if (item.PostingCode === 223 || item.PostingCode == 221) {
                        if (item.TaxCode != "") {
                            chaptercode = item.TaxCode
                        }
                    }

                    TaxDetails.push({
                        PostKeyCode: parseInt(item.PostingCode),
                        TaxCode: parseInt(item.TaxCode),
                        TaxPer: item.TaxPer,
                        TaxAmount: item.TaxAmount,
                        GlAcno: gstGlAcNo,
                        DrCr: item.DrCr,
                        SrNo: item.SrNo,
                        FormulaCode: $('#Formula').val()
                    });
                });

                if (MatISale.length == 0) {
                    alert("Amount can not be zero.");
                    return false;
                }

                var sandprd_order = {
                    TrnDate: $("#TranDate").val(),
                    UnitCode: $("#ddlUnit").val(),
                    SubGlAcNo: subglacno,
                    GlAcNo: glacno,
                    RefNo: $("#hfRefNo").val(),
                    RefDate: $("#hfRefDate").val(),
                    CreditDays: $("#CreditDays").val(),
                    PoValidity: $("#PoValDate").val(),
                    Fright: $("#drpFrieght").val(),
                    IsTestCertificate: istestcert,
                    TrnAmount: net_amount,
                    TaxCode: tax_code,
                    ChapterCode: chaptercode,
                    FormulaCode: $("#Formula").val(),
                    PoType: $("#ddlOrderType").val(),
                    Remark: $("#Narration").val(),
                    TermsCondition: $("#TermsCondition").val(),
                    IsExciseNot: excisenot,
                    IsExciseInRate: excisein,
                    PartyPoNo: $("#PoNo").val(),
                    PartyPoAmendNo: $("#PoNoAmdNo").val(),
                    PartyPoDate: $("#PoDate").val(),
                    PoNo: $("#hfSaleOrder").val(),
                    PoAmendNo: $("#hfSaleOrderAmend").val(),
                    PoDate: $("#hfSaleOrderDate").val(),
                    TransportMode: $("#ddlDespMode").val(),
                    LrNo: $("#hfRefNo").val(),
                    LrDate: $("#hfRefDate").val(),
                    PackedIn: $("#PackedIn").val(),
                    NoOfBoxes: $("#NoOfBoxes").val(),
                    GSTNotApp: gstnotapp,
                    TaxRound: gstround,
                    NetRound: netround,
                    IsToolAdv: isToolAdv,
                    TaxRound: gstround,
                    GSTNotApp: gstnotapp,
                    NetRound: netround,
                    DueDate: $("#DueDate").val(),
                    SaleClass: $("#ddlSalesClass").val(),
                    BankExpGlAcNo: $("#BankExpGlAcNo").val(),
                    BankExpSubGlAcNo: $("#BankExpSubGlAcNo").val(),
                    CostCenterCode: $("#hfCostCenter").val(),
                    MatISales: MatISale,
                    TaxDetails: TaxDetails,
                    RefFlag: 1
                };

                console.log("Create Service gather data:")
                console.log(sandprd_order)
                //return false;

                $("#mainContent").html('<div></div>');
                $.ajax({
                    url: 'ServiceInvoice/create',
                    type: "POST",
                    async: false,
                    contentType: "application/json",
                    dataType: "json",
                    data: JSON.stringify(sandprd_order),
                    success: function (response, status, xhr) {
                        if (response == 0) {
                            var urlName = 'ServiceInvoice/Index';
                            $.ajax({
                                url: urlName,
                                type: "GET",
                                success: function (response, status, xhr) {
                                    $("#mainContent").html(response);
                                },
                                error: function (err) {
                                    $("#mainContent").html(err);
                                }
                            });
                        }
                    },
                    error: function (error) {
                        //alert("Error : " + error.toSource());
                        alert("1");
                        showErrorPopup(error);
                    }
                });
            }
        });

        $('.number').keypress(function (event) {
            var $this = $(this);
            if ((event.which != 46 || $this.val().indexOf('.') != -1) &&
               ((event.which < 48 || event.which > 57) &&
               (event.which != 0 && event.which != 8))) {
                event.preventDefault();
            }

            var text = $(this).val();
            if ((event.which == 46) && (text.indexOf('.') == -1)) {
                setTimeout(function () {
                    if ($this.val().substring($this.val().indexOf('.')).length > 3) {
                        $this.val($this.val().substring(0, $this.val().indexOf('.') + 3));
                    }
                }, 1);
            }

            if ((text.indexOf('.') != -1) &&
                (text.substring(text.indexOf('.')).length > 2) &&
                (event.which != 0 && event.which != 8) &&
                ($(this)[0].selectionStart >= text.length - 2)) {
                event.preventDefault();
            }
        });

        $("#posearch").click(function () {
            debugger;
            $("#ddlCust").select2();
            if ($('#ddlCust > option').length == 0) {
                var urlName = " ServiceInvoice/GetRentalCustomerList";
                $.ajax({
                    url: urlName,
                    type: "POST",
                    datatype: "json",
                    success: function (data) {
                        console.log("ServiceInvoice/GetRentalCustomerList data:")
                        console.log(data)
                        $.each(data, function (i, item) {
                            $("#ddlCust").append('<option value=' + item.CustSubGl + '>' + item.Customer + '</option>');
                        });
                        if (Object.keys(data).length > 0) {
                            $('#ddlCust').select2().select2('val', data[0].CustSubGl);
                            $('#ddlCust').trigger('change');
                        }
                    },
                    error: function (err) {
                        showErrorPopup(err);
                        alert("2");
                    }
                });
            }
        });

        $('#ddlCust').change(function (e) {

            var subglacno = $("#ddlCust").val();
            var OldPoNo = 0;
            if (subglacno !== undefined) {
                var urlName = " ServiceInvoice/GetCustomerWiseRentailDataList?SubGlAcNo=" + subglacno;
                $.ajax({
                    url: urlName,
                    dataType: "json",
                    type: "POST",
                    contentType: "application/json; charset=utf-8",
                    success: function (data) {
                        $('#tblPOList tr').not(function () { return !!$(this).has('th').length; }).remove();
                        var cur_row_num = 1;

                        $.each(data, function (i, item) {
                            var row = '<tr ondblclick="javascript:dblclkRow(\'' + item.TrnNo + '\',\'' + item.TrnAmendNo + '\')">';
                            if (OldPoNo != (item.SaleOredrNo)) {
                                row = row + "<td class='text-center'> " + item.SaleOredrNo + "</td>";
                                row = row + "<td class='text-center'>" + item.TrnDate + "</td>";
                            }
                            else {
                                row = row + "<td> &nbsp;</td>";
                                row = row + "<td> &nbsp;</td>";
                            }
                            row = row + "<td class='text-center'>" + item.RefSrNo + "</td>";
                            row = row + "<td>" + item.MaterialName + "</td>";
                            row = row + "<td class='text-right'>" + item.DiscRate + "</td>";
                            row = row + "<td class='text-right'>" + item.Qty + "</td>";
                            row = row + "<td>" + item.Customer + "</td>";
                            row = row + "<td class='text-center'>" + (item.PartyPoNo != null ? item.PartyPoNo : "") + "</td>";
                            row = row + "<td class='text-center'>" + item.PartyPoDate + "</td>";
                            $('#tblPOList > tbody').append(row);
                            OldPoNo = item.SaleOredrNo;
                        });
                    },
                    error: function (response) {
                        //showErrorPopup(response);
                        //alert("3");
                    },
                    failure: function (response) {
                        showErrorPopup(response);
                        alert("4");
                    }
                });
            }
        });

    });

    function calDueDate() {
        var cr_days = $("#CreditDays").val();;
        var txt_trn_date = $("#TranDate").val();;
        var trn_date = txt_trn_date.substring(6, 10) + txt_trn_date.substring(3, 5) + txt_trn_date.substring(0, 2);
        var ret_dt = (AddDay(trn_date, cr_days, 'dd/MM/yyyy'));
        $("#DueDate").val(ret_dt);
    }

    function calculateSum() {
        var sum = 0.00;

        $('#tblMaterials').find("[id*=Amount]").each(function () {
            sum = sum + parseFloat($(this).val());
        });
        $('#transaction').val(sum.toFixed(2));
    }

    function calculateWipStock(row_num) {
        var stock = 0;
        var mat_code = $("#MatCode" + row_num + "").val();
        var wipstage_code = $("#drpWipStage" + row_num + "").val();
        var urlName = " ServiceInvoice/GetWipStageWsStock?MaterialCode=" + mat_code + "&WipStageCode=" + wipstage_code;
        $.ajax({
            url: urlName,
            type: "POST",
            datatype: "json",
            async: false,
            success: function (data) {
                if (data.Success || data.Success == null) {
                    stock = data.Stock;
                    $("#lblAmt" + row_num + "").html(stock);

                } else {
                    stock = 0;
                    $("#lblAmt" + row_num + "").html(0);
                }
            },
            error: function (error) {
                //alert("Error : " + error.toSource())
                showErrorPopup(error);
                alert("5");
            }
        });
    }

    function calculateAmt(obj) {

        var sum = 0.00;
        var id = '#' + obj.id
        var NQty = $(id).parent().parent().parent().find("[id^=Qty]").val();
        var NRate = $(id).parent().parent().parent().find("[id^=Rate]").val();
        var NPerRate = $(id).parent().parent().parent().find("[id^=PerRate]").val();
        var NDisc = $(id).parent().parent().parent().find("[id^=Disc]").val();
        var CastWt = $(id).parent().parent().parent().find("[id^=CastingWt]").val();
        var CastWt = $(id).parent().parent().parent().find("[id^=CastingWt]").val();
        var oldQty = $(id).parent().parent().parent().find("[id^=hfQty]").val();
        var stock = $(id).parent().parent().parent().find("[id^=Stock]").val();
        var stock_check = $("#hfStockCheck").val();
        var po_type = $("#hfPoType").val();
        var Total = 0.00;
        var DiscRate = 0.00;
        var PerKg = 0;

        if ($(id).parent().parent().parent().find("[id^=IsPerKg]").is(":checked")) {
            PerKg = 1;
        }

        if (stock_check == "1") {
            if (parseFloat(NQty) > parseFloat(stock)) {
                $.smallBox({
                    title: "Quantity",
                    content: "Quantity Not Greater Than Stock.",
                    color: "#C46A69",
                    timeout: 3000,
                });
                $(id).parent().parent().parent().find("[id^=Qty]").val("0");
                return false;
            }
        }

        if (po_type != "102") {
            if (parseFloat(NQty) > parseFloat(oldQty)) {
                $.smallBox({
                    title: "Quantity",
                    content: "Quantity Not Greater Than " + oldQty + "",
                    color: "#C46A69",
                    timeout: 3000,
                });
                $(id).parent().parent().parent().find("[id^=Qty]").val("0");
                return false;
            }
        }

        if (parseFloat(NPerRate) > 0) {
            NRate = parseFloat(NRate) / parseFloat(NPerRate);
        }

        if (parseInt(PerKg) == 1) {
            NRate = parseFloat(NRate) * parseFloat(CastWt);
        }

        Total = parseFloat(NRate) * parseFloat(NQty);

        if (NDisc != "0") {
            DiscRate = parseFloat(NRate) - ((NRate / 100.00) * NDisc).toFixed(2);
            var disc = (parseFloat(Total) * parseFloat(NDisc)) / 100;
            Total = parseFloat(Total - disc);
        }
        else {
            DiscRate = NRate;
        }

        $(id).parent().parent().parent().find("[id^=Amount]").val(Total.toFixed(2));
        $(id).parent().parent().parent().find("[id^=DisRate]").val(DiscRate.toFixed(2));
        calculateSum();
        assignBasicAmount();
    }

    function assignBasicAmount() {
        $('#TaxAmount1').val($('#transaction').val());
        calculate();
    }

    function bindMatrix(trn_no, amend_no) {
        var urlName = "../../Finance/Matrix/EditPo?TrnNo=" + trn_no + "&AmendNo=" + amend_no;
        $.ajax({
            url: urlName,
            type: "POST",
            async: false,
            success: function (response, status, xhr) {
                $('#matrix').html(response);
                assignBasicAmount();
            },
            error: function (err) {
                //alert("Error : " + error.toSource())
                showErrorPopup(error);
                alert("6");
            }
        });
    }

    function dblclkRow(trn_no, amend_no) {
        $("#hfTrnNo").val(trn_no);
        $("#hfTrnAmendNo").val(amend_no);

        if (trn_no !== undefined || amend_no != undefined) {

            fillGrid(trn_no, amend_no)
            bindMatrix(trn_no, amend_no)
        }
        $('#myModal').modal('toggle');
    }

    function fillGrid(trn_no, amend_no) {
        var trnno = trn_no;
        var amdno = amend_no;
        var urlName = " ServiceInvoice/GetServiceOrderDetail?TrnNo=" + trnno + "&TrnAmendNo=" + amdno;
        $.ajax({
            url: urlName,
            dataType: "json",
            type: "POST",
            async: false,
            contentType: "application/json; charset=utf-8",
            success: function (data) {
                if (data.PoType == "101") {
                    $('#lblPoType').html("One Time");
                }
                debugger
                if (data.PoType == "102") {
                    $('#lblPoType').html("Open");
                }
                $("#hfPoType").val(data.PoType);
                $('#ddlUnit').select2().select2('val', data.UnitCode);
                $('#Formula').select2().select2('val', data.FormulaCode);
                $('#drpFrieght').select2().select2('val', data.Fright);
                $("#CreditDays").val(data.CreditDays);
                $("#hfSaleOrder").val(data.SoTrnNo);
                $("#hfSaleOrderAmend").val(data.AmendNo);

                if ($('#ddlCustomer').find("option[value^='" + data.SubGlAcNo + "']").length) {
                    $('#ddlCustomer').select2().select2('val', $('#ddlCustomer').find("option[value^='" + data.SubGlAcNo + "']").val());
                } else {
                    $('#ddlCustomer').select2().select2('val', '');
                }

                $("#hfConsignee").val(data.Gl);
                $("#lblConsignee").val(data.ConsigneeName);
                $('#lblSaleOrderNo').html(data.ShortTrnNo);
                $('#lblSoNo').html(data.ShortRefTrnNo);
                $('#ddlExciseType').select2().select2('val', data.ExciseTypeCode);
                $('#ddlSalesClass').select2().select2('val', data.SalesClasification);
                $('#PoNo').val(data.PartyPoNo);
                $('#PoNoAmdNo').val(data.PoAmendNo);
                $('#PoDate').val(data.TrnDate);
                $('#Narration').val(data.Remark);
                //$("#GstNo").val(data.GstIn);
                $('#hfSaleOrderDate').val(data.TrnDate);
                $('#hfRefNo').val(data.RefNo);
                $('#hfRefDate').val(data.RefDate);

                if (data.IsTransportPaidBy == "1") {
                    $('#IsTransport').prop('checked', true);
                }
                if (data.IsCarrierPaidBy == "1") {
                    $('#IsCarrier').prop('checked', true);
                }
                var cur_row_num = 1;
                $('#tblMaterials tr').not(function () { return !!$(this).has('th').length; }).remove();
                $.each(data.MatIs, function (i, item) {
                    var stock = 0;
                    var MaterialBill = [];
                    var urlName = " ServiceInvoice/GetWipStageWsStock?MaterialCode=" + item.MaterialCode + "&WipStageCode=" + item.WipStageCode;
                    $.ajax({
                        url: urlName,
                        type: "POST",
                        datatype: "json",
                        success: function (data) {
                            if (data.Success || data.Success == null) {
                                stock = data.Stock;

                            } else {
                                stock = 0;
                            }
                        },
                        error: function (error) {
                            alert("Error : " + error.toSource())
                        }
                    });

                    var cur_row_nums = 1;
                    var row = "<tr>"
                    row = row + "<td class='text-center'> " + cur_row_num + "</td>";
                    row = row + "<td>" + item.MaterialName + "<input  id='MatCode" + cur_row_num + "' type='hidden' value='" + item.MaterialCode + "'><input  id='" + item.MaterialCode + "' type='hidden' value='" + item.MaterialCode + "'></td>";
                    row = row + "<td class='text-center'> " + stock + "<input  id='Stock" + cur_row_num + "' type='hidden' value='" + stock + "'><input  id='SrNo" + cur_row_num + "' type='hidden' value='" + item.SrNo + "'></td>";
                    row = row + "<td class='text-center'> " + item.MaterialUom + "</td>";
                    row = row + "<td class='text-center'> " + item.Rate + "<input  id='Rate" + cur_row_num + "' type='hidden' value='" + item.Rate + "'><input  id='GlAcNo" + cur_row_num + "' type='hidden' value='" + item.SaleGl + "'></td>";
                    row = row + "<td class='text-center'> " + item.RatePer + "<input  id='PerRate" + cur_row_num + "' type='hidden' value='" + item.RatePer + "'><input  id='SubGlAcNo" + cur_row_num + "' type='hidden' value='" + item.SaleSubGl + "'></td>";
                    row = row + "<td class='text-center'> " + item.DiscPer + "<input  id='Disc" + cur_row_num + "' type='hidden' value='" + item.DiscPer + "'><input id='DisRate" + cur_row_num + "' type='hidden' value='" + item.DiscRate + "'><input id='hfQty" + cur_row_num + "' type='hidden' value='" + item.Quantity + "'></td>";
                    row = row + '<td class="text-center"> <label class="input"><input class="number text-right" onblur="javascript:calculateAmt(this)" id="Qty' + cur_row_num + '" name="Qty' + cur_row_num + '" value="' + item.Quantity + '" type="text"><b class="tooltip tooltip-top-right"><i class="fa fa-warning txt-color-teal"></i>Input Quantity</b></label></td>';
                    row = row + '<td class="text-center"> <label class="input"><input class="number text-right" onblur="javascript:calculateSum(this),assignBasicAmount()" id="Amount' + cur_row_num + '" value="' + item.Amount + '" type="text" disabled="disabled"><b class="tooltip tooltip-top-right" " ><i class="fa fa-warning txt-color-teal"></i>Amount</b></label></td>'
                    row = row + "</tr>";
                    $('#tblMaterials > tbody').append(row);
                    cur_row_num++;
                });

                var row = "<tr>";
                row = row + "<td colspan='08'> </td>";
                row = row + '<td><label class="input"><input class="form-control text-right" disabled="disabled" value="0.00" id="transaction" type="text"><b class="tooltip tooltip-top-right"><i class="fa fa-warning txt-color-teal"></i>Total Qty</b></label></td>'
                row = row + "</tr>";
                $('#tblMaterials > tbody').append(row);
                calculateSum();

                calDueDate();
            },
            error: function (response) {
                alert(response.responseText);
            },
            failure: function (response) {
                alert(response.responseText);
            }
        });
    }



    $(function () {
        $('[id*=txtMainCostCenter]').keyup(function () {
            if ($("#txtMainCostCenter").val().trim().length >= 3) {
                dontBlock = true;
            }
        });

        $(function () {
            $('[id*=txtMainCostCenter]').autocomplete({
                int: true,
                highlight: true,
                minLength: 3
                , source: function (request, response) {
                    $.ajax({
                        url: "ServiceInvoice/CostcenterList?searchtext=" + $("#txtMainCostCenter").val(),
                        dataType: "json",
                        type: "POST",
                        contentType: "application/json; charset=utf-8",
                        success: function (data) {
                            $('#hfCostCenter').val(0);
                            items = [];
                            map = {};
                            $.each(data, function (i, item) {
                                var id = item.CostCenterCode;
                                var name = item.CostCenterName;

                                map[name] = { id: id, name: name };
                                items.push(name);
                            });
                            response(items);
                            $(".dropdown-menu").css("height", "auto");
                        },
                        error: function (response) {
                            //alert(response.responseText);
                            showErrorPopup(response);
                            alert("10");
                        },
                        failure: function (response) {
                            showErrorPopup(response);
                            alert("11");
                        }
                    });
                },
                select: function (event, ui) {
                    $('#hfCostCenter').val(map[ui.item.value].id);
                }
            });
        })

    })
    function CheckInputVehicalNo() {
        var VehicleNo = $("#VehicleNo").val()

        if (VehicleNo.indexOf(' ') !== -1) {
            var inputValue = VehicleNo;
            VehicleNo = inputValue.replace(/\s/g, '');
            $("#VehicleNo").val(VehicleNo)
        }
    }

    function showErrorPopup(message) {
        let text = message;

        if (message && typeof message === "object") {
            try {
                text = [
                    message.status ? "Status: " + message.status + " " + (message.statusText || "") : "",
                    message.responseText || message.stack || message.message ||
                    JSON.stringify(message, null, 2)
                ].filter(Boolean).join("\n\n");
            }
            catch (e) {
                text = String(message);
            }
        }

        $("#ErrorPopupMessage").text(String(text || ""));
        $("#ErrorPopUp").show();
    }

    function closeErrorPopup() {
        $("#ErrorPopUp").hide();
    }
</script>
```  