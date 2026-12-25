## Only for Details.cshtml
```csharp
@if (@Model.DeleteReason != "" && @Model.DeleteReason != null)
{
    <section class="col-md-12">
        <div class="col-md-9">
            <div class="col-md-2">
                <label class="label">Delete Reason</label>
            </div>
            <div class="col-md-8">
                <label class="input">
                    <input type="text" class="form-control" name="DeleteReason" value="@Model.DeleteReason" id="DeleteReason" placeholder="Delete Reason" disabled="disabled" />
                    <b class="tooltip tooltip-top-right">
                        <i class="fa fa-warning txt-color-teal"></i>
                        Delete Reason
                    </b>
                </label>
            </div>
        </div>
    </section>
}
```  