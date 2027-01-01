## Create page
```csharp
@using ZanvarGroup.Erp.Business.Transactions.Production
@using ZanvarGroup.Erp.Business.Masters
@using ZanvarGroup.Erp.Business.Base
@{
var materialList = ViewBag.MaterialData as List<PackingDetails>;

int customerCode = ViewBag.CustomerCode;
string customerName = ViewBag.CustomerName;
int sellerCode = ViewBag.SellerCode;
string sellerName = ViewBag.SellerName;
int IsOverSeas = ViewBag.IsOverSeas;
List<Company> CompanyLst = ViewBag.CompanyList;
ViewBag.CompanyList = CompanyLst;
int IsPriceBreak = ViewBag.IsPriceBreak;
int CurrentCompany = ViewBag.CompanyCode;
List<PackingDetails> SupplierList = ViewBag.SupplierList as List<PackingDetails>;

int CurIndex = 1;
}

<div id="content">
<section id="buttons"></section>
<section id="widget-grid" class="">
<div class="row">
<article class="col-xs-12 col-sm-12 col-md-12 col-lg-12">
<section class="jarviswidget jarviswidget-color-blueDark top-border" id="wid-id-1" data-widget-editbutton="false">

<section class="navigation-button">
<div class="col-xs-12 col-sm-12 col-md-12 col-lg-12">

<section class="col-md-3">
<div class="pull-left">
<h1 style="font-weight:800;color: #720102;">PACKING BOM CONFIGURATION</h1>
</div>
</section>

</div>
</section>


<section style="border:1px solid #A3A3A3; padding:10px 20px 0px 20px; border-radius:10px;  margin:70px 20px 0px 20px;">
<h3 style="font-weight:800;color: #720102;">1. PACKING BOM HEADER</h3>

<section id="Line1" style="display: flex; gap: 15px; width: 100%; margin-bottom:10px;">

<div style="width:25%;">
<label style="font-size:15px;font-weight:600;">Customer Name</label><br />
<input style="width:100%;" id="CustomerName" type="text" value="@customerName" readonly disabled />
<input id="hfCustomerCode" type="hidden" value="@customerCode" />
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Seller Company</label><br />
<input style="width:100%;" id="SellerCompany" type="text" value="@sellerName" readonly disabled />
<input id="hfSellerCompanyId" type="hidden" value="@sellerCode" />
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Packing Destination</label>
<select name="ddlPackingDestination" id="ddlPackingDestination" style="width:100%;">
@foreach (Company item in CompanyLst)
{
<option value="@item.CompanyId" @(item.CompanyId == CurrentCompany ? "selected" : "")>
@item.CompanyName
</option>
}

</select>
</div>

</section>


<section id="Line2" style="display:flex; gap:15px; width:100%; margin-bottom:10px;">

<div style="width:51%;" id="PartShown">
<label style="font-size:15px;font-weight:600; display:block; margin-bottom:10px;">
Part Name
</label>

<table id="PartQuantityTable" class="table table-striped table-bordered" style="width:100%; margin-bottom:0;">

<thead>
<tr>
<th style="width:33%; text-align:center;"> Part Name </th>
<th style="width:33%; text-align:center;"> Part Code </th>
<th style="width:33%; text-align:center;"> Per Box Part Qty </th>
</tr>
</thead>

<tbody>
@foreach (PackingDetails item in materialList)
{
<tr>
<td style="text-align:left;">
@item.MaterialName
<input type="hidden" class="hfPartCode" value="@item.MaterialCode" />
</td>

<td style="text-align:center;">
@item.DrawingNo
</td>

<td>
<input type="text" class="partQuantityVal" style="width:100%; text-align:right;" oninput="validateIntegerInput(this); calculateTotalPackingCost();" placeholder="Enter Qty" />
</td>
</tr>
}
</tbody>
</table>
</div>

<div style="width:25%;">
<label style="font-size:15px;font-weight:600; display:block; margin-bottom:10px;">BOM Type</label>
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">
@if (IsOverSeas == 0)
{
@:Domestic
}
else if (IsOverSeas == 1)
{
@:Export
}
else
{
@:Unknown
}
</div>
</div>

</section>


<section id="Line3" style="display: flex; gap: 15px; width: 100%; margin-bottom:10px;">

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Price Breakup Available</label><br />
@if (IsPriceBreak == 0)
{
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">No</div>
}
else if (IsPriceBreak == 1)
{
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">Yes</div>
}
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600; display:block; margin-bottom:5px;">Effective Date</label>
<div class="input-group">
<input class="form-control" id="dtEffectiveDate" type="text" placeholder="Select a date">
<span class="input-group-addon"><i class="fa fa-calendar"></i></span>
</div>
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Revision No</label><br />
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">0</div>
</div>

</section>


<section id="Line4" style="display: flex; gap: 15px; width: 100%; margin-bottom:10px;">

<div style="width:50%;">
<label style="font-size:15px;font-weight:600;">Remark</label><br />
<textarea style="width:100%;" id="txtRemark"></textarea>
</div>

</section>

</section>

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


<table id="PackingMaterialBomDetails" class="table table-striped table-bordered" width="100%">
<thead>
<tr>
<th style="width: 5%; text-align: center;">SrNo</th>
<th style="width: 10%; text-align: center;">Mateial Code</th>
<th style="width: 20%; text-align: center;">Packing Material</th>
<th style="width: 15%; text-align: center;">Mateial Group</th>
<th style="width: 7%; text-align: center;">Unit</th>
<th style="width: 7%; text-align: center;">Type</th>
<th style="width: 7%; text-align: center;">Supplier</th>
<th style="width: 7%; text-align: center;">Rate (₹)</th>
<th style="width: 7%; text-align: center;">Qty/Box</th>
<th style="width: 7%; text-align: center;">Cost/Piece (₹)</th>
<th style="width: 7%; text-align: center;">Action</th>
</tr>
</thead>
<tbody></tbody>
</table>
<section id="FooterLine" style="display:none; gap:15px; width:100%; margin-bottom:10px;">
<div style="display:flex">

<div style="width:70%;"></div>
<div style="width:30%; display:flex; align-items:center; min-height:50px;">

<div>
<div style="font-weight:700; font-size: 20px;   ">
Total Packing Cost Per Box   (₹)
</div>
</div>

<span style="width:50px;"></span>

<div style="color:#720102; font-size: 20px; font-weight:700;">
<div id="totalPackingCost" style="margin-left:5px;">
0.00
</div>
</div>
</div>
</div>

<div style="display:flex">
<div style="width:87%;"></div>
<div style="width:25%; display:flex; align-items:center; min-height:50px;">

<div>
<div style="font-weight:700; font-size: 20px;   ">
Cost Per Piece  (₹)
</div>
</div>

<span style="width:50px;"></span>

<div style="color:#720102; font-size: 20px; font-weight:700;">
<div id="costPerPiece" style="margin-left:5px;">
0.00
</div>
</div>
</div>
</div>

</section>

<div style="padding-top:5px;">
<div class="col-xs-12 col-sm-12 col-md-12 col-lg-12" style="padding-top:5px; margin-top: 15px;">

<a class="btn pull-right margin-bottom-5" id="save" href="javascript:void(0);">
Save
</a>

<a class="btn pull-right margin-bottom-5" id="btnfootercancel" href="PackingDetails/index" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true" style="margin-right:10px;">
Cancel
</a>

</div>
</div>

</section>

</section>
</article>
</div>
</section>
</div>

<!-- Popup -->
<div id="PopUpUI_Supplier" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,.5); z-index:999;">
<div style="width:70%; margin:1% auto; background:#fff; border-radius:6px; height:80vh; overflow:hidden; padding:0px;">

<div class="modal-header" style="height: 50px; padding:5px; background-color: #720102 !important;">
<div class="col-md-12" style="padding: 0px">
<div class="col-md-2" style="padding: 0px">
<img src="~/content/img/logo.png" style="height : 40px">
</div>
<div class="col-md-8" style="text-align: center; padding-top: 5px;">
<label style="font-size : 20px"><b> Attatch Suppliers </b></label>
</div>
<div class="col-md-2">
<button type="button" class="a-button-close" data-dismiss="modal" aria-hidden="true" style="margin-top:8px;" onclick="closePopup_Supplier()">
<i class="fa fa-lg fa-fw fa-close"></i>
</button>
</div>
</div>
</div>

<div style="margin:15px 15px 0 15px; font-size:15px;">

<div style="display:flex; align-items:center; width:100%;">

<div style="width:105px; flex-shrink:0;">
<label style="color:#000000 !important; margin:0; line-height:30px;">Item Name:</label>
</div>
<div style="width:45%;">
<label class="label label-info" id="lblItemName" style="color:#000000 !important; margin:0; line-height:30px;">
<b></b>
</label>
</div>
<div style="width:10%;"> </div>
<div style="width:100px; flex-shrink:0;">
<label style="color:#000000 !important; margin:0; line-height:30px;">Item Type:</label>
</div>
<div style="width:100px;">
<label class="label label-info" id="lblItemType" style="color:#000000 !important; margin:0; line-height:30px;">
<b></b>
</label>
</div>

</div>

</div>

<div style="margin:5px 15px 0 15px; font-size:15px;">
<div style="display:flex; align-items:center; width:100%;">

<div style="width:105px; flex-shrink:0;">
<label style="color:#000000 !important; margin:0; line-height:30px; display:block;"> Supplier: </label>
</div>
<div style="width:45%;">
<select name="ddlSupplier" id="ddlSupplier" style=" width:100%; height:30px; margin:0; padding:2px 5px;">
@foreach (PackingDetails item in SupplierList)
{
<option value="@item.SupplierCode">
@item.SupplierName
</option>
}
</select>
</div>
<div style="width:10%;"> </div>
<div style="width:103px; flex-shrink:0;">
<button type="button" onclick="handleSupAddRow()" style=" background-color:#720102; color:white; width:103px; height:30px; padding:0; font-size:10px; font-weight:700; border:none; border-radius:3px; margin:0;">
<i class="fa fa-plus"></i> Add Supplier
</button>
</div>

</div>

</div>


<div style="padding:10px 15px; max-height:55vh; overflow:auto;">
<table id="Supplier_Table" class="table table-striped table-bordered table-hover" width="100%">
<thead>
<tr>
<th style="text-align:center; width:10%;">Sr No</th>
<th style="text-align:center; width:50%;">Supplier Name</th>
<th style="text-align:center; width:25%;">Supplier Percentage</th>
<th style="text-align:center; width:15%;">Action</th>
</tr>
</thead>
<tbody></tbody>
</table>

</div>

<div class="col-md-12" style="margin-top:15px; font-size:15px; display:flex; justify-content:flex-end; align-items:center;">

<div style="text-align:right;">
<div style="font-weight:700; padding:10px;">
Total Supplier Percentage:
<span id="supplierPercentageTotal"></span>%
</div>

<div style="text-align:right;">
<button type="button" onclick="saveSupplierPopup()" style="background-color:#720102; color:white; padding:4px 15px; border:none; border-radius:2px;">
OK
</button>
</div>
</div>

</div>

</div>

</div>
<!--./ Popup -->

<style>
#btnfootercancel, #save {
background-color: #720102;
color: white;
}

#PartQuantityTable th,
#Supplier_Table th,
#PackingMaterialBomDetails th {
background-color: #720102;
}
</style>

<script type="text/javascript">

$(document).ready(function () {
$("#MatDropdown").hide();
$("#ddlOrderType").select2();

$("#ddlPackingDestination").select2();
$(".bomType").select2();
$("#ddlSupplier").select2();

$("#dtEffectiveDate").datepicker({
defaultDate: "+1w",
changeMonth: true,
numberOfMonths: 1,
dateFormat: 'dd/mm/yy',
prevText: '<i class="fa fa-chevron-left"></i>',
nextText: '<i class="fa fa-chevron-right"></i>',
onClose: function (selectedDate) {
$("#from").datepicker("option", "maxDate", selectedDate);
}
});
});

$(document).off("change", "#ddlOrderType").on("change", "#ddlOrderType", function () {
$("#MatDropdown").show();
});

function customWarning(p_focus_id, p_title, p_description, p_color, p_time_in_ms) {

$(p_focus_id).focus();

$.smallBox({
title: p_title,
content: p_description,
color: p_color,
timeout: p_time_in_ms
});
}

function validateIntegerInput(obj) {
let value = obj.value;
value = value.replace(/[^0-9]/g, '');
obj.value = value;
}

function validateDecimalInput(obj) {
let value = obj.value;
value = value.replace(/[^0-9.]/g, '');
const parts = value.split('.');
if (parts.length > 2) {
value = parts[0] + '.' + parts[1];
}
obj.value = value;
}

function closePopup_Supplier() {
$('#PopUpUI_Supplier').hide();
}

function handleSupAddRow() {

if (!currentSupplierRow || currentSupplierRow.length === 0) {
customWarning("#", "Supplier", "Please select a material first.", "#C46A69", 3000);
return;
}

var supplierCode = $("#ddlSupplier").val();

if (!supplierCode) {
customWarning("#ddlSupplier", "Supplier", "Please select a supplier.", "#C46A69", 3000);
return;
}

var supplierName = $("#ddlSupplier option:selected").text().trim();

var alreadyExists = false;

$("#Supplier_Table tbody tr").each(function () {

var existingCode = $(this).find(".supplierCode").val();

if (existingCode == supplierCode) {
alreadyExists = true;
return false;
}
});

if (alreadyExists) {
customWarning("#ddlSupplier", "Supplier", "This supplier is already added.", "#C46A69", 3000);

return;
}

var rowCount = $("#Supplier_Table tbody tr").length;

var row = `
<tr>
<td style="text-align:center;" class="supplierSrNo">
${rowCount + 1}
</td>

<td>
${supplierName}
<input type="hidden" class="supplierCode" value="${supplierCode}" />
</td>

<td>
<input type="text"
class="supplierPercentage"
style="width:100%; text-align:right;"
oninput="validateDecimalInput(this); calculateSupplierTotal();" />
</td>

<td style="text-align:center;">
<button type="button"
class="btn btn-danger btn-xs"
onclick="deleteSupplierRow(this)"
title="Delete Supplier">
<i class="fa fa-trash"></i>
</button>
</td>
</tr>
`;

$("#Supplier_Table tbody").append(row);

refreshSupplierSrNo();
calculateSupplierTotal();
}


function saveSupplierPopup() {

if (!currentSupplierRow || currentSupplierRow.length === 0) {
closePopup_Supplier();
return;
}

var total = calculateSupplierTotal();

if (Math.abs(total - 100) > 0.001) {
customWarning("#supplierPercentageTotal", "Supplier Percentage", "Total Supplier Percentage must be exactly 100%. Current total is " + total.toFixed(2) + "%.", "#C46A69", 4000);
return;
}

var suppliers = [];

$("#Supplier_Table tbody tr").each(function () {
var supplierCode = $(this).find(".supplierCode").val();
var supplierName = $(this).find("td:eq(1)").clone().children().remove().end().text().trim();
var percentage = parseFloat($(this).find(".supplierPercentage").val()) || 0;

suppliers.push({
SupplierCode: supplierCode,
SupplierName: supplierName,
Percentage: percentage
});
});

currentSupplierRow.find(".supplierData").val(JSON.stringify(suppliers));

console.log(suppliers);
customWarning("", "Suppliers Saved", "Material wise suppliers attatched", "#5B835B", 4000);
closePopup_Supplier();
}


$("#autoFillinputMatName").keyup(function () {
if ($("#autoFillinputMatName").val().trim().length >= 3) {
dontBlock = true;
}
});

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

function handleAddRow() {

var materialCode = $("#aFhfMatCode").val();
var materialName = $("#autoFillinputMatName").val().trim();

if (!materialCode) {
customWarning("#", "Material", "Please select a material.", "#C46A69", 3000);
return;
}

if (!materialName) {
customWarning("#", "Material", "Please select a material.", "#C46A69", 3000);
return;
}


var alreadyExists = false;
$("#PackingMaterialBomDetails tbody tr").each(function () {

var existingCode = $(this).find(".tdhfMatCode").val();

if (existingCode == materialCode) {
alreadyExists = true;
return false;
}
});

if (alreadyExists) {
customWarning("#", "Material", "This material is already added.", "#C46A69", 3000);
return;
}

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

$.ajax({
url: urlString,
type: "POST",
dataType: "json",

success: function (data) {

if (!data) {
customWarning("#", "Material", "Material details not found.", "#C46A69", 3000);
return;
}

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

var tbody = $("#PackingMaterialBomDetails tbody");


var row = `
<tr>
<td style="text-align:center;" class ="srNo"></td>

<td style="text-align:center;">
${data.MaterialCode || "-"}
</td>

<td style="text-align:left;">
${data.MaterialName}
<input type="hidden" class ="tdhfMatName" value="${data.MaterialName}" />
<input type="hidden" class="tdhfMatCode" value="${data.MaterialCode}" />
<input type="hidden" class ="supplierData" value="[]" />
</td>

<td style="text-align:left;">
${data.StockListGroupName || "-"}
</td>

<td style="text-align: center;">
${data.MaterialUOM || "-"}
</td>

<td style="text-align: center;">
<b>${bomTypeText}</b>
<input type="hidden" class ="bomType" value="${OrderType}" />
</td>

<td style="text-align: center;">
<button type="button" class ="btn btn-add" onclick="showSupplierData(this)">
<i class ="fa fa-plus"></i> Add
</button>
</td>

<td style="text-align: center;">
<span class ="materialRate">${data.Rate || 0}</span>
<input type="hidden" class ="tdhfmaterialRate" value="${data.Rate}" />
</td>

<td>
<input type="text" class="tdhfQty" style="width:100%; text-align:right;"
oninput="validateDecimalInput(this); calculateCost(this)" onblur="tdhfQtyValueCheck(this)" />
</td>

<td style="text-align: center;">
<span class="costPerPiece">0.00</span>
</td>

<td style="text-align: center;">
<button type="button" class="btn btn-danger btn-xs" onclick="DeleteRow(this)">
<i class="fa fa-trash"></i>
</button>
</td>
</tr>
`;

tbody.append(row);
//$(".bomType").select2();

refreshSrNo();

calculateTotalPackingCost();

$("#autoFillinputMatName").val("");
$("#aFhfMatCode").val("");
//$("#save").show();
},

error: function (xhr) {
alert("Error: " + xhr.status + ": " + xhr.statusText);
}
});
}

function DeleteRow(button) {
$(button).closest("tr").remove();
refreshSrNo();
calculateTotalPackingCost();
}

function refreshSrNo() {
$("#PackingMaterialBomDetails tbody tr").each(function (index) {
$(this).find(".srNo").text(index + 1);
});
}

function calculateCost(input) {
var row = $(input).closest("tr");
var rate = parseFloat(row.find(".materialRate").text()) || 0;
var qty = parseFloat($(input).val()) || 0;
var cost = rate * qty;
row.find(".costPerPiece").text(cost.toFixed(2));
calculateTotalPackingCost();
}


function calculateTotalPackingCost() {

var totalPackingCost = 0;
var totalPartQuantity = 0;

var rowCount = $("#PackingMaterialBomDetails tbody tr").length;

$("#PackingMaterialBomDetails tbody tr").each(function () {

var cost = parseFloat($(this).find(".costPerPiece").text()) || 0;

totalPackingCost += cost;
});

$("#PartQuantityTable tbody tr").each(function () {

var partQuantity = parseFloat($(this).find(".partQuantityVal").val()) || 0;

totalPartQuantity += partQuantity;
});

$("#totalPackingCost").text(totalPackingCost.toFixed(2));

var costPerPiece = 0;

if (totalPartQuantity > 0) {
costPerPiece = totalPackingCost / totalPartQuantity;
}

$("#costPerPiece").text(costPerPiece.toFixed(2));

if (rowCount > 0) {

$("#FooterLine").css("display", "block");

} else {

$("#FooterLine").hide();

$("#totalPackingCost").text("0.00");
$("#costPerPiece").text("0.00");
}
}

function tdhfQtyValueCheck(obj) {
var currentRow = $(obj).val();

if (!currentRow || currentRow.trim() === "") {
customWarning("#", "Input Error", "Input Qty/Box value", "#C46A69", 3000);
}
}

$("#save").click(function () {

debugger;
var currentDate = new Date().toISOString().slice(0, 10).replace(/-/g, "");
var CustomerCodeVal = $("#hfCustomerCode").val();
var SellerCompanyIdVal = $("#hfSellerCompanyId").val();
var PackingDestinationVal = $("#ddlPackingDestination").val();
var EffectiveDateVal = $("#dtEffectiveDate").val();
var RemarkVal = $("#txtRemark").val();

// Checks
if (EffectiveDateVal == "" || EffectiveDateVal == undefined || EffectiveDateVal == null) {
customWarning("#", "Effective Date", "please select effective date", "#C46A69", 3000);
supplierValidationFailed = true;
return false;
}



// Part Codes

var iList = [];
$("#PartQuantityTable tbody tr").each(function () {

var PartCodeVal = $(this).find(".hfPartCode").val();
var PerBoxPartQuantityVal = $(this).find(".partQuantityVal").val();

if (PerBoxPartQuantityVal == "" ||
PerBoxPartQuantityVal == undefined ||
PerBoxPartQuantityVal == null) {

customWarning("#", "Per Box Part Quantity", "please input quantity properly", "#C46A69", 3000);
supplierValidationFailed = true;
return false;
}

iList.push({
MaterialCode: PartCodeVal,
PerBoxPartQty: PerBoxPartQuantityVal
});

});


if ($("#PackingMaterialBomDetails tbody tr").length <= 0) {
customWarning("#", "No Packing Material", "Please add at least one packing material in the BOM DETAILS table.", "#C46A69", 3000);
supplierValidationFailed = true;
return false;
}

var iBomList = [];
$("#PackingMaterialBomDetails tbody tr").each(function () {

var MaterialCodeVal = $(this).find(".tdhfMatCode").val();
var QuantityVal = $(this).find(".tdhfQty").val();
var BomTypeVal = $(this).find(".bomType").val();
var MaterialRateVal = $(this).find(".tdhfmaterialRate").val();

if (QuantityVal == "" ||
QuantityVal == undefined ||
QuantityVal == 0 ||
QuantityVal == null) {

customWarning("#", "Per Quantity", "please input quantity properly", "#C46A69", 3000);
supplierValidationFailed = true;
return false;
}

iBomList.push({
MaterialCode: MaterialCodeVal,
Quantity: QuantityVal,
BomType: BomTypeVal,
Rate: MaterialRateVal
});

});

var iBomSupList = [];
var supplierValidationFailed = false;

$("#PackingMaterialBomDetails tbody tr").each(function () {

var currentRow = $(this);
var materialCode = currentRow.find(".tdhfMatCode").val();
var materialName = currentRow.find(".tdhfMatName").val();
var supplierData = currentRow.find(".supplierData").val();
var suppliers = [];

try {
suppliers = supplierData ? JSON.parse(supplierData) : [];
}
catch (e) {
suppliers = [];
}


if (!Array.isArray(suppliers) || suppliers.length === 0) {

customWarning("#", "Supplier Required", "Please add at least one supplier for material: <br> <b>" + materialName + "</b>.", "#C46A69", 4000);
supplierValidationFailed = true;
return false;
}

$.each(suppliers, function (index, supplier) {

iBomSupList.push({
MaterialCode: materialCode,
SubGlAcNo: supplier.SupplierCode,
SupplierPercentage: supplier.Percentage
});

});

});

if (supplierValidationFailed) {
return;
}


var ParaObj = {
TrnDate: currentDate,
CustomerCode: CustomerCodeVal,
SellerCompanyCode: SellerCompanyIdVal,
PackingDestination: PackingDestinationVal,
EffectiveDate: EffectiveDateVal,
Remark: RemarkVal,
LstPackingDetailsI: iList,
LstPackingDetailsIBom: iBomList,
LstPackingDetailsIBomSup: iBomSupList
}

console.log(ParaObj);
//return false;

$.ajax({
url: 'PackingDetails/CreateSave',
type: "POST",
async: false,
contentType: "application/json",
dataType: "json",
data: JSON.stringify(ParaObj),
success: function (response, status, xhr) {
if (response === 0) {
var urlName = 'PackingDetails/index';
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
error: function (xhr) {
alert("Error: " + xhr.status + ": " + xhr.statusText);
}
});
});



var currentSupplierRow = null;

function showSupplierData(button) {

currentSupplierRow = $(button).closest("tr");

if (currentSupplierRow.length === 0) {
customWarning("#", "Supplier", "Unable to identify the selected material row.", "#C46A69", 3000);
return;
}

var materialName = currentSupplierRow.find(".tdhfMatName").val();
var materialCode = currentSupplierRow.find(".tdhfMatCode").val();
var bomTypeValue = currentSupplierRow.find(".bomType").val();
var bomTypeText = currentSupplierRow.find(".bomType option:selected").text();

$("#lblItemName").text(materialName).attr("data-material-code", materialCode);
$("#lblItemType").text(bomTypeText).attr("data-bom-type", bomTypeValue);

loadSupplierTable(currentSupplierRow);

$("#PopUpUI_Supplier").show();
}

function loadSupplierTable(row) {

var supplierData = row.find(".supplierData").val();
var suppliers = [];

try {
suppliers = supplierData ? JSON.parse(supplierData) : [];
}
catch (e) {
suppliers = [];
}

var tbody = $("#Supplier_Table tbody");

tbody.empty();

$.each(suppliers, function (index, supplier) {

var tableRow = `
<tr>

<td style="text-align:center;" class="supplierSrNo">
${index + 1}
</td>

<td>
${supplier.SupplierName}
<input type="hidden" class="supplierCode" value="${supplier.SupplierCode}" />
</td>

<td>
<input type="text" class="supplierPercentage" value="${supplier.Percentage}" style="width:100%; text-align:right;" oninput="validateDecimalInput(this); calculateSupplierTotal();" />
</td>

<td style="text-align:center;">
<button type="button" class="btn btn-danger btn-xs" onclick="deleteSupplierRow(this)" title="Delete Supplier">
<i class="fa fa-trash"></i>
</button>
</td>

</tr>
`;

tbody.append(tableRow);
});

refreshSupplierSrNo();
calculateSupplierTotal();
}

function deleteSupplierRow(button) {
$(button).closest("tr").remove();
refreshSupplierSrNo();
calculateSupplierTotal();
}

function refreshSupplierSrNo() {

$("#Supplier_Table tbody tr").each(function (index) {

$(this).find(".supplierSrNo").text(index + 1);

});
}



function calculateSupplierTotal() {
var total = 0;

$("#Supplier_Table tbody tr").each(function () {
var percentage = parseFloat($(this).find(".supplierPercentage").val()) || 0;
total += percentage;
});

$("#supplierPercentageTotal").text(total.toFixed(2));

return total;
}

</script>

```  

## Edit Page
```csharp
@using ZanvarGroup.Erp.Business.Transactions.Production
@using ZanvarGroup.Erp.Business.Masters
@model PackingDetailsAmend

@{
string CompanyName = ViewBag.CompanyName;
int IsPriceBreak = ViewBag.IsPriceBreak;
int srNo = 1;

List<PackingDetails> SupplierList = ViewBag.SupplierList as List<PackingDetails>;
}



<div id="content">
<section id="buttons"></section>
<section id="widget-grid" class="">
<div class="row">
<article class="col-xs-12 col-sm-12 col-md-12 col-lg-12">
<section class="jarviswidget jarviswidget-color-blueDark top-border" id="wid-id-1" data-widget-editbutton="false">

<input type="hidden" id="hfAmendNo" value="@Model.AmendNo" />
<input type="hidden" id="hfTrnNo" value="@Model.TrnNo" />
<input type="hidden" id="hfCrtBy" value="@Model.CrtBy" />


<section class="navigation-button">
<div class="col-xs-12 col-sm-12 col-md-12 col-lg-12">

<section class="col-md-3">
<div class="pull-left">
<h1 style="font-weight:800;color: #720102;">PACKING BOM CONFIGURATION</h1>
</div>
</section>

</div>
</section>



<section style="border:1px solid #A3A3A3; padding:10px 20px 0px 20px; border-radius:10px;  margin:70px 20px 0px 20px;">
<h3 style="font-weight:800;color: #720102;">1. PACKING BOM HEADER</h3>

<section id="Line1" style="display: flex; gap: 15px; width: 100%; margin-bottom:10px;">

<div style="width:25%;">
<label style="font-size:15px;font-weight:600;">Customer Name</label><br />
<input style="width:100%;" id="CustomerName" type="text" value="@Model.CustomerName" readonly disabled />
<input id="hfCustomerCode" type="hidden" value="@Model.CustomerCode" />
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Seller Company</label><br />
<input style="width:100%;" id="SellerCompany" type="text" value="@Model.SellerCompanyName" readonly disabled />
<input id="hfSellerCompanyId" type="hidden" value="@Model.SellerCompanyCode" />
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Packing Destination</label>
<input style="width:100%;" id="PackingDestinationName" type="text" value="@CompanyName" readonly disabled />
<input id="hfPackingDestination" type="hidden" value="@Model.PackingDestination" />
</div>

</section>




<section id="Line2" style="display:flex; gap:15px; width:100%; margin-bottom:10px;">

<div style="width:51%;" id="PartShown">
<label style="font-size:15px;font-weight:600; display:block; margin-bottom:10px;">
Part Name
</label>

<table id="PartQuantityTable" class="table table-striped table-bordered" style="width:100%; margin-bottom:0;">

<thead>
<tr>
<th style="width:33%; text-align:center;"> Part Name </th>
<th style="width:33%; text-align:center;"> Part Code </th>
<th style="width:33%; text-align:center;"> Per Box Part Qty </th>
</tr>
</thead>

<tbody>
@foreach (PackingDetailsI item in Model.LstPackingDetailsI)
{
<tr>
<td style="text-align:left;">
@item.MaterialName
<input type="hidden" class="hfPartCode" value="@item.MaterialCode" />
</td>

<td style="text-align:left;">
@item.DrawingNo
</td>
<td>
<input type="text" class="partQuantityVal" style="width:100%; text-align:right;" oninput="validateIntegerInput(this); calculateTotalPackingCost();" placeholder="Enter Qty" value="@item.PerBoxPartQty" />
</td>
</tr>
}
</tbody>
</table>
</div>

<div style="width:25%;">
<label style="font-size:15px;font-weight:600; display:block; margin-bottom:10px;">BOM Type</label>
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">
@if (Model.IsOverSeas == 0)
{
@:Domestic
}
else if (Model.IsOverSeas == 1)
{
@:Export
}
else
{
@:Unknown
}
</div>
</div>

</section>


<section id="Line3" style="display: flex; gap: 15px; width: 100%; margin-bottom:10px;">

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Price Breakup Available</label><br />
@if (IsPriceBreak == 0)
{
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">No</div>
}
else if (IsPriceBreak == 1)
{
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">Yes</div>
}
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600; display:block; margin-bottom:5px;">Effective Date</label>
<div class="input-group">
<input class="form-control" id="dtEffectiveDate" type="text" placeholder="Select a date"
value="@(DateTime.ParseExact(Model.EffectiveDate.ToString(), "yyyyMMdd", null).ToString("dd'/'MM'/'yyyy"))">
<span class="input-group-addon"><i class="fa fa-calendar"></i></span>
</div>
</div>

<div style="width:25%">
<label style="font-size:15px;font-weight:600;">Revision No</label><br />
<div style="width:100px; background-color:white; margin:1px; padding:5px; border:1px solid #ccc; text-align:center; font-size:15px; border-radius: 0 20px 0px 20px;">@Model.AmendNo</div>
</div>

</section>


<section id="Line4" style="display: flex; gap: 15px; width: 100%; margin-bottom:10px;">

<div style="width:50%;">
<label style="font-size:15px;font-weight:600;">Remark</label><br />
<textarea style="width:100%;" id="txtRemark">@Model.Remark</textarea>
</div>

</section>


</section>

<section style="border:1px solid #A3A3A3; padding:10px 20px 0px 20px; border-radius:10px;  margin:10px 20px 0px 20px;">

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


<table id="PackingMaterialBomDetails" class="table table-striped table-bordered" width="100%">
<thead>
<tr>
<th style="width: 5%; text-align: center;">SrNo</th>
<th style="width: 10%; text-align: center;">Mateial Code</th>
<th style="width: 30%; text-align: center;">Packing Material</th>
<th style="width: 20%; text-align: center;">Mateial Group</th>
<th style="width: 7%; text-align: center;">Unit</th>
<th style="width: 7%; text-align: center;">Type</th>
<th style="width: 7%; text-align: center;">Supplier</th>
<th style="width: 7%; text-align: center;">Rate (₹)</th>
<th style="width: 7%; text-align: center;">Qty/Box</th>
<th style="width: 7%; text-align: center;">Cost/Piece (₹)</th>
<th style="width: 7%; text-align: center;">Action</th>
</tr>
</thead>
<tbody>

@foreach (PackingDetailsIBom item in Model.LstPackingDetailsIBom)
{
<tr>
<td style="text-align:center;">
@srNo
</td>
<td style="text-align:center;">
@(item.MaterialCode)
</td>
<td style="text-align:left;">
@item.MaterialName
<input type="hidden" class="tdhfMatCode" value="@item.MaterialCode" />
<input type="hidden" class="tdhfMatName" value="@item.MaterialName" />

@*<input type="hidden" class="supplierData" value="[]" />*@
@{
var materialSuppliers = Model.LstPackingDetailsIBomSup
.Where(x => x.MaterialCode == item.MaterialCode)
.Select(x => new
{
SupplierCode = x.SubGlAcNo,
SupplierName = x.SupplierName,
Percentage = x.SupplierPercentage
})
.ToList();

var supplierJson = Newtonsoft.Json.JsonConvert.SerializeObject(materialSuppliers);
}

<input type="hidden" class="supplierData" value='@Html.Raw(HttpUtility.HtmlAttributeEncode(supplierJson))' />
</td>
<td style="text-align:left;">
@(item.StockListGroupName ?? "-")
</td>
<td style="text-align:center;">
@(item.MaterialUOM ?? "-")
</td>

<td style="text-align: center;">
<select class="bomType" style="width:100%;" disabled>
<option value="0" @(item.BomType == 0 ? "selected" : "")>Rental</option>
<option value="1" @(item.BomType == 1 ? "selected" : "")>Purchase</option>
</select>
</td>
<td style="text-align: center;">
<button type="button" class="btn btn-add" onclick="showSupplierData(this)">
<i class="fa fa-edit"></i> Edit
</button>
</td>
<td style="text-align:center;">
<span class="materialRate">@item.Rate</span>
<input type="hidden" class="tdhfmaterialRate" value="@item.Rate" />
</td>
<td>
<input type="text" class="tdhfQty" value="@item.Quantity" style="width:100%; text-align:right;" oninput="validateDecimalInput(this); calculateCost(this)" onblur="tdhfQtyValueCheck(this)" />
</td>
<td style="text-align:center;">
<span class="costPerPiece">
@((item.Rate * item.Quantity).ToString("0.00"))
</span>
</td>
<td style="text-align: center;">
<button type="button" class="btn btn-danger btn-xs" onclick="DeleteRow(this)">
<i class="fa fa-trash"></i>
</button>
</td>
</tr>
srNo++;
}
</tbody>
</table>


<section id="FooterLine" style="display:none; gap:15px; width:100%; margin-bottom:10px;">
<div style="display:flex">

<div style="width:70%;"></div>
<div style="width:30%; display:flex; align-items:center; min-height:50px;">

<div>
<div style="font-weight:700; font-size: 20px;   ">
Total Packing Cost Per Box   (₹)
</div>
</div>

<span style="width:50px;"></span>

<div style="color:#720102; font-size: 20px; font-weight:700;">
<div id="totalPackingCost" style="margin-left:5px;">
0.00
</div>
</div>
</div>
</div>

<div style="display:flex">
<div style="width:87%;"></div>
<div style="width:25%; display:flex; align-items:center; min-height:50px;">

<div>
<div style="font-weight:700; font-size: 20px;   ">
Cost Per Piece  (₹)
</div>
</div>

<span style="width:50px;"></span>

<div style="color:#720102; font-size: 20px; font-weight:700;">
<div id="costPerPiece" style="margin-left:5px;">
0.00
</div>
</div>
</div>
</div>

</section>


<div style="padding-top:5px;">
<div class="col-xs-12 col-sm-12 col-md-12 col-lg-12" style="padding-top:5px; margin-top: 15px;">

<a class="btn pull-right margin-bottom-5" id="save" href="javascript:void(0);">
Save
</a>

<a class="btn pull-right margin-bottom-5" id="btnfootercancel" href="PackingDetailsAmend/index" data-ajax-update="#mainContent" data-ajax-mode="replace" data-ajax-method="GET" data-ajax="true" style="margin-right:10px;">
Cancel
</a>

</div>
</div>


</section>

</section>
</article>
</div>
</section>
</div>

<!-- Popup -->
<div id="PopUpUI_Supplier" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,.5); z-index:999;">
<div style="width:70%; margin:1% auto; background:#fff; border-radius:6px; height:80vh; overflow:hidden; padding:0px;">

<div class="modal-header" style="height: 50px; padding:5px; background-color: #720102 !important;">
<div class="col-md-12" style="padding: 0px">
<div class="col-md-2" style="padding: 0px">
<img src="~/content/img/logo.png" style="height : 40px">
</div>
<div class="col-md-8" style="text-align: center; padding-top: 5px;">
<label style="font-size : 20px"><b> Attatch Suppliers </b></label>
</div>
<div class="col-md-2">
<button type="button" class="a-button-close" data-dismiss="modal" aria-hidden="true" style="margin-top:8px;" onclick="closePopup_Supplier()">
<i class="fa fa-lg fa-fw fa-close"></i>
</button>
</div>
</div>
</div>

<div style="margin:15px 15px 0 15px; font-size:15px;">

<div style="display:flex; align-items:center; width:100%;">

<div style="width:105px; flex-shrink:0;">
<label style="color:#000000 !important; margin:0; line-height:30px;">Item Name:</label>
</div>
<div style="width:45%;">
<label class="label label-info" id="lblItemName" style="color:#000000 !important; margin:0; line-height:30px;">
<b></b>
</label>
</div>
<div style="width:10%;"> </div>
<div style="width:100px; flex-shrink:0;">
<label style="color:#000000 !important; margin:0; line-height:30px;">Item Type:</label>
</div>
<div style="width:100px;">
<label class="label label-info" id="lblItemType" style="color:#000000 !important; margin:0; line-height:30px;">
<b></b>
</label>
</div>

</div>

</div>

<div style="margin:5px 15px 0 15px; font-size:15px;">
<div style="display:flex; align-items:center; width:100%;">

<div style="width:105px; flex-shrink:0;">
<label style="color:#000000 !important; margin:0; line-height:30px; display:block;"> Supplier: </label>
</div>
<div style="width:45%;">
<select name="ddlSupplier" id="ddlSupplier" style=" width:100%; height:30px; margin:0; padding:2px 5px;">
@foreach (PackingDetails item in SupplierList)
{
<option value="@item.SupplierCode">
@item.SupplierName
</option>
}
</select>
</div>
<div style="width:10%;"> </div>
<div style="width:103px; flex-shrink:0;">
<button type="button" onclick="handleSupAddRow()" style=" background-color:#720102; color:white; width:103px; height:30px; padding:0; font-size:10px; font-weight:700; border:none; border-radius:3px; margin:0;">
<i class="fa fa-plus"></i> Add Supplier
</button>
</div>

</div>

</div>


<div style="padding:10px 15px; max-height:55vh; overflow:auto;">
<table id="Supplier_Table" class="table table-striped table-bordered table-hover" width="100%">
<thead>
<tr>
<th style="text-align:center; width:10%;">Sr No</th>
<th style="text-align:center; width:50%;">Supplier Name</th>
<th style="text-align:center; width:25%;">Supplier Percentage</th>
<th style="text-align:center; width:15%;">Action</th>
</tr>
</thead>
<tbody>
@*@foreach (PackingDetailsIBomSup item in Model.LstPackingDetailsIBomSup)
{
<tr>
<td style="text-align:center;">
@srNoBomSup
</td>
<td style="text-align:left;">
@item.SupplierName
<input type="hidden" class="supplierCode" value="@item.SubGlAcNo" />
</td>
<td>
<input type="text" class="supplierPercentage" value="@item.SupplierPercentage" style="width:100%; text-align:right;" oninput="validateDecimalInput(this); calculateSupplierTotal();" />
</td>
<td style="text-align:center;">
<button type="button" class="btn btn-danger btn-xs" onclick="deleteSupplierRow(this)" title="Delete Supplier">
<i class="fa fa-trash"></i>
</button>
</td>
</tr>
srNoBomSup++;

}*@
</tbody>
</table>

</div>

<div class="col-md-12" style="margin-top:15px; font-size:15px; display:flex; justify-content:flex-end; align-items:center;">

<div style="text-align:right;">
<div style="font-weight:700; padding:10px;">
Total Supplier Percentage:
<span id="supplierPercentageTotal"></span>%
</div>

<div style="text-align:right;">
<button type="button" onclick="saveSupplierPopup()" style="background-color:#720102; color:white; padding:4px 15px; border:none; border-radius:2px;">
OK
</button>
</div>
</div>

</div>

</div>

</div>
<!--./ Popup -->



<style>
#btnfootercancel, #save {
background-color: #720102;
color: white;
}

#Supplier_Table th,
#PartQuantityTable th,
#PackingMaterialBomDetails th {
background-color: #720102;
}
</style>


<script type="text/javascript">

$(document).ready(function () {

$("#MatDropdown").hide();
$("#ddlOrderType").select2();

$("#dtEffectiveDate").datepicker({
defaultDate: "+1w",
changeMonth: true,
numberOfMonths: 1,
dateFormat: 'dd/mm/yy',
prevText: '<i class="fa fa-chevron-left"></i>',
nextText: '<i class="fa fa-chevron-right"></i>',
onClose: function (selectedDate) {
$("#from").datepicker("option", "maxDate", selectedDate);
}
});
$("#ddlSupplier").select2();
calculateTotalPackingCost();
});

$(document).off("change", "#ddlOrderType").on("change", "#ddlOrderType", function () {
$("#MatDropdown").show();
});

$("#ddlSupplier").select2();

function customWarning(p_focus_id, p_title, p_description, p_color, p_time_in_ms) {

$(p_focus_id).focus();

$.smallBox({
title: p_title,
content: p_description,
color: p_color,
timeout: p_time_in_ms
});
}

function validateIntegerInput(obj) {
let value = obj.value;
value = value.replace(/[^0-9]/g, '');
obj.value = value;
}

function validateDecimalInput(obj) {
let value = obj.value;
value = value.replace(/[^0-9.]/g, '');
const parts = value.split('.');
if (parts.length > 2) {
value = parts[0] + '.' + parts[1];
}
obj.value = value;
}


$("#autoFillinputMatName").keyup(function () {
if ($("#autoFillinputMatName").val().trim().length >= 3) {
dontBlock = true;
}
});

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

function handleAddRow() {

var materialCode = $("#aFhfMatCode").val();
var materialName = $("#autoFillinputMatName").val().trim();

if (!materialCode) {
customWarning("#", "Material", "Please select a material.", "#C46A69", 3000);
return;
}

if (!materialName) {
customWarning("#", "Material", "Please select a material.", "#C46A69", 3000);
return;
}


var alreadyExists = false;
$("#PackingMaterialBomDetails tbody tr").each(function () {

var existingCode = $(this).find(".tdhfMatCode").val();

if (existingCode == materialCode) {
alreadyExists = true;
return false;
}
});

if (alreadyExists) {
customWarning("#", "Material", "This material is already added.", "#C46A69", 3000);
return;
}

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

$.ajax({
url: urlString,
type: "POST",
dataType: "json",


success: function (data) {

if (!data) {
customWarning("#", "Material", "Material details not found.", "#C46A69", 3000);
return;
}

var tbody = $("#PackingMaterialBomDetails tbody");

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

var row = `
<tr>
<td style="text-align:center;" class ="srNo"></td>

<td style="text-align:center;">
${data.MaterialCode || "-"}
</td>

<td style="text-align:left;">
${data.MaterialName}
<input type="hidden" class ="tdhfMatCode" value="${data.MaterialCode}" />
<input type="hidden" class ="tdhfMatName" value="${data.MaterialName}" />
</td>

<td style="text-align:left;">
${data.StockListGroupName || "-"}
</td>

<td style="text-align: center;">
${data.MaterialUOM || "-"}
</td>

<td style="text-align: center;">
<b>${bomTypeText}</b>
<input type="hidden" class ="bomType" value="${OrderType}" />
</td>

<td style="text-align: center;">
<button type="button" class ="btn btn-add" onclick="showSupplierData(this)">
<i class ="fa fa-plus"></i> Add
</button>
</td>

<td style="text-align: center;">
<span class ="materialRate">${data.Rate || 0}</span>
<input type="hidden" class ="tdhfmaterialRate" value="${data.Rate}" />
</td>

<td>
<input type="text" class="tdhfQty" style="width:100%; text-align:right;"
oninput="validateDecimalInput(this); calculateCost(this)" onblur="tdhfQtyValueCheck(this)" />
</td>

<td style="text-align: center;">
<span class="costPerPiece">0.00</span>
</td>

<td style="text-align: center;">
<button type="button" class="btn btn-danger btn-xs" onclick="DeleteRow(this)">
<i class="fa fa-trash"></i>
</button>
</td>
</tr>
`;

tbody.append(row);

refreshSrNo();

calculateTotalPackingCost();

$("#autoFillinputMatName").val("");
$("#aFhfMatCode").val("");
//$("#save").show();
},

error: function (xhr) {
alert( "Error: " + xhr.status + ": " + xhr.statusText );
}
});
}

function DeleteRow(button) {
$(button).closest("tr").remove();
refreshSrNo();
calculateTotalPackingCost();
}

function refreshSrNo() {
$("#PackingMaterialBomDetails tbody tr").each(function (index) {
$(this).find(".srNo").text(index + 1);
});
}

function calculateCost(input) {
var row = $(input).closest("tr");
var rate = parseFloat(row.find(".materialRate").text()) || 0;
var qty = parseFloat($(input).val()) || 0;
var cost = rate * qty;
row.find(".costPerPiece").text(cost.toFixed(2));
calculateTotalPackingCost();
}

function calculateTotalPackingCost() {

var totalPackingCost = 0;
var totalPartQuantity = 0;

var rowCount = $("#PackingMaterialBomDetails tbody tr").length;

$("#PackingMaterialBomDetails tbody tr").each(function () {

var cost = parseFloat($(this).find(".costPerPiece").text()) || 0;

totalPackingCost += cost;
});

$("#PartQuantityTable tbody tr").each(function () {

var partQuantity = parseFloat($(this).find(".partQuantityVal").val()) || 0;

totalPartQuantity += partQuantity;
});

$("#totalPackingCost").text(totalPackingCost.toFixed(2));

var costPerPiece = 0;

if (totalPartQuantity > 0) {
costPerPiece = totalPackingCost / totalPartQuantity;
}

$("#costPerPiece").text(costPerPiece.toFixed(2));

if (rowCount > 0) {

$("#FooterLine").css("display", "block");

} else {

$("#FooterLine").hide();

$("#totalPackingCost").text("0.00");
$("#costPerPiece").text("0.00");
}
}

function tdhfQtyValueCheck(obj) {
var currentRow = $(obj).val();

if (!currentRow || currentRow.trim() === "") {
customWarning("#", "Input Error", "Input Qty/Box value", "#C46A69", 3000);
}
}

$("#save").click(function () {

debugger;
var trnNo = $("#hfTrnNo").val();
var amendNo = $("#hfAmendNo").val();
var crtBy = $("#hfCrtBy").val();
var currentDate = new Date().toISOString().slice(0, 10).replace(/-/g, "");
var CustomerCodeVal = $("#hfCustomerCode").val();
var SellerCompanyIdVal = $("#hfSellerCompanyId").val();
var PackingDestinationVal = $("#hfPackingDestination").val();
var EffectiveDateVal = $("#dtEffectiveDate").val();
var RemarkVal = $("#txtRemark").val();

if (EffectiveDateVal == "" || EffectiveDateVal == undefined || EffectiveDateVal == null) {
customWarning("#", "Effective Date", "please select effective date", "#C46A69", 3000);
return false;
}

var iList = [];
$("#PartQuantityTable tbody tr").each(function () {

var PartCodeVal = $(this).find(".hfPartCode").val();

var PerBoxPartQuantityVal = $(this).find(".partQuantityVal").val();

if (PerBoxPartQuantityVal == "" || PerBoxPartQuantityVal == undefined || PerBoxPartQuantityVal == null) {
customWarning("#", "Per Box Part Quantity", "please input quantity properly", "#C46A69", 3000);
return false;
}

iList.push({
MaterialCode: PartCodeVal,
PerBoxPartQty: PerBoxPartQuantityVal
});

});


var iBomList = [];
$("#PackingMaterialBomDetails tbody tr").each(function () {

var MaterialCodeVal = $(this).find(".tdhfMatCode").val();
var QuantityVal = $(this).find(".tdhfQty").val();
var BomTypeVal = $(this).find(".bomType").val();
var MaterialRateVal = $(this).find(".tdhfmaterialRate").val();

if (QuantityVal == "" ||
QuantityVal == undefined ||
QuantityVal == null) {

customWarning("#", "Per Quantity", "please input quantity properly", "#C46A69", 3000);

return false;
}

iBomList.push({
MaterialCode: MaterialCodeVal,
Quantity: QuantityVal,
BomType: BomTypeVal,
Rate: MaterialRateVal
});

});
var iBomSupList = [];
var supplierValidationFailed = false;

$("#PackingMaterialBomDetails tbody tr").each(function () {

var currentRow = $(this);
var materialCode = currentRow.find(".tdhfMatCode").val();
var materialName = currentRow.find(".tdhfMatName").val();
var supplierData = currentRow.find(".supplierData").val();
var suppliers = [];

try {
suppliers = supplierData ? JSON.parse(supplierData) : [];
}
catch (e) {
suppliers = [];
}


if (!Array.isArray(suppliers) || suppliers.length === 0) {

customWarning("#", "Supplier Required", "Please add at least one supplier for material: <br> <b>" + materialName + "</b>.", "#C46A69", 4000);
supplierValidationFailed = true;
return false;
}

$.each(suppliers, function (index, supplier) {

iBomSupList.push({
MaterialCode: materialCode,
SubGlAcNo: supplier.SupplierCode,
SupplierPercentage: supplier.Percentage
});

});

});

if (supplierValidationFailed) {
return false;
}

var ParaObj = {
TrnNo: trnNo,
TrnDate: currentDate,
AmendNo: amendNo,
CrtBy: crtBy,
CustomerCode: CustomerCodeVal,
SellerCompanyCode: SellerCompanyIdVal,
PackingDestination: PackingDestinationVal,
EffectiveDate: EffectiveDateVal,
Remark: RemarkVal,
LstPackingDetailsI: iList,
LstPackingDetailsIBom: iBomList,
LstPackingDetailsIBomSup: iBomSupList
}

console.log(ParaObj);
//return false;

$.ajax({
url: 'PackingDetailsAmend/CreateAmend',
type: "POST",
async: false,
contentType: "application/json",
dataType: "json",
data: JSON.stringify(ParaObj),
success: function (response, status, xhr) {
if (response === 0) {
var urlName = 'PackingDetailsAmend/index';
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
error: function (xhr) {
alert("Error: " + xhr.status + ": " + xhr.statusText);
}
});
});


function closePopup_Supplier() {
$('#PopUpUI_Supplier').hide();
}


function handleSupAddRow() {

if (!currentSupplierRow || currentSupplierRow.length === 0) {
customWarning("#", "Supplier", "Please select a material first.", "#C46A69", 3000);
return;
}

var supplierCode = $("#ddlSupplier").val();

if (!supplierCode) {
customWarning("#ddlSupplier", "Supplier", "Please select a supplier.", "#C46A69", 3000);
return;
}

var supplierName = $("#ddlSupplier option:selected").text().trim();
var alreadyExists = false;
$("#Supplier_Table tbody tr").each(function () {

var existingCode = $(this).find(".supplierCode").val();

if (existingCode == supplierCode) {
alreadyExists = true;
return false;
}
});

if (alreadyExists) {
customWarning("#ddlSupplier", "Supplier", "This supplier is already added.", "#C46A69", 3000);

return;
}

var rowCount = $("#Supplier_Table tbody tr").length;

var row = `
<tr>
<td style="text-align:center;" class="supplierSrNo">
${rowCount + 1}
</td>

<td>
${supplierName}
<input type="hidden" class="supplierCode" value="${supplierCode}" />
</td>

<td>
<input type="text"
class="supplierPercentage"
style="width:100%; text-align:right;"
oninput="validateDecimalInput(this); calculateSupplierTotal();" />
</td>

<td style="text-align:center;">
<button type="button"
class="btn btn-danger btn-xs"
onclick="deleteSupplierRow(this)"
title="Delete Supplier">
<i class="fa fa-trash"></i>
</button>
</td>
</tr>
`;

$("#Supplier_Table tbody").append(row);
refreshSupplierSrNo();
calculateSupplierTotal();
}

function deleteSupplierRow(button) {
$(button).closest("tr").remove();
refreshSupplierSrNo();
calculateSupplierTotal();
}

function refreshSupplierSrNo() {

$("#Supplier_Table tbody tr").each(function (index) {
$(this).find(".supplierSrNo").text(index + 1);
});
}

function saveSupplierPopup() {

if (!currentSupplierRow || currentSupplierRow.length === 0) {
closePopup_Supplier();
return;
}

var total = calculateSupplierTotal();

if (Math.abs(total - 100) > 0.001) {
customWarning("#supplierPercentageTotal", "Supplier Percentage", "Total Supplier Percentage must be exactly 100%. Current total is " + total.toFixed(2) + "%.", "#C46A69", 4000);
return;
}

var suppliers = [];
$("#Supplier_Table tbody tr").each(function () {

var supplierCode = $(this).find(".supplierCode").val();
var supplierName = $(this).find("td:eq(1)").clone().children().remove().end().text().trim();
var percentage = parseFloat($(this).find(".supplierPercentage").val()) || 0;

suppliers.push({
SupplierCode: supplierCode,
SupplierName: supplierName,
Percentage: percentage
});
});

currentSupplierRow.find(".supplierData").val(JSON.stringify(suppliers));

customWarning("", "Suppliers Saved", "Material wise suppliers attached", "#5B835B", 4000);

closePopup_Supplier();
}

function calculateSupplierTotal() {
var total = 0;
$("#Supplier_Table tbody tr").each(function () {
var percentage = parseFloat($(this).find(".supplierPercentage").val()) || 0;
total += percentage;
});
$("#supplierPercentageTotal").text(total.toFixed(2));
return total;
}

var currentSupplierRow = null;
function showSupplierData(button) {
currentSupplierRow = $(button).closest("tr");

if (currentSupplierRow.length === 0) {
customWarning("#", "Supplier", "Unable to identify the selected material row.", "#C46A69", 3000);
return;
}

var materialName = currentSupplierRow.find(".tdhfMatName").val();
var materialCode = currentSupplierRow.find(".tdhfMatCode").val();
var bomTypeValue = currentSupplierRow.find(".bomType").val();
var bomTypeText = currentSupplierRow.find(".bomType option:selected").text();

$("#lblItemName").text(materialName).attr("data-material-code", materialCode);
$("#lblItemType").text(bomTypeText).attr("data-bom-type", bomTypeValue);
loadSupplierTable(currentSupplierRow);
$("#PopUpUI_Supplier").show();
}



function loadSupplierTable(row) {
var tbody = $("#Supplier_Table tbody");
tbody.empty();
var supplierData = row.find(".supplierData").val();
var suppliers = [];

try {
suppliers = supplierData ? JSON.parse(supplierData) : [];
}
catch (e) {
console.error("Invalid supplier data:", e);
suppliers = [];
}

$.each(suppliers, function (index, supplier) {

var tableRow = `
<tr>

<td style="text-align:center;" class="supplierSrNo">
${index + 1}
</td>

<td style="text-align:left;">
${supplier.SupplierName}
<input type="hidden" class="supplierCode" value="${supplier.SupplierCode}" />
</td>

<td>
<input type="text" class="supplierPercentage" value="${supplier.Percentage}" style="width:100%; text-align:right;" oninput="validateDecimalInput(this); calculateSupplierTotal();" />
</td>

<td style="text-align:center;">
<button type="button" class="btn btn-danger btn-xs" onclick="deleteSupplierRow(this)" title="Delete Supplier">
<i class="fa fa-trash"></i>
</button>
</td>

</tr>
`;

tbody.append(tableRow);
});

refreshSupplierSrNo();
calculateSupplierTotal();
}

</script>
```  