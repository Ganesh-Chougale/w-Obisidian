# **Reusable Error Popup**

**## Markup**

```cs
<div id="ErrorPopUp" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,.5); z-index:99999;">
    <div style="width:50%; margin:10% auto; background:white; border-radius:6px; overflow:hidden;">

        <div style="background:#092347; color:white; padding:10px; display:flex; justify-content:space-between;">
            <b>Message</b>
            <button type="button" onclick="closeErrorPopup()" style="border:0; background:none; color:white; font-size:20px; cursor:pointer;">&times;</button>
        </div>

        <pre id="ErrorPopupMessage" style="padding:15px; margin:0; white-space:pre-wrap; overflow-wrap:anywhere; max-height:65vh; overflow:auto;"></pre>

    </div>
</div>
```

**## Js**

```js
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
```

**## How to use it**

**A. Display a normal message**

```js
showErrorPopup("Data saved successfully!");
```

**B. Display an AJAX error**

```js
error: function (err) {
    showErrorPopup(err);
}
```

**C. Display HTTP error details**

```js
error: function (xhr) {
    showErrorPopup(xhr);
}
```

**## Implementation Notes**

- Uses jQuery `.show()`, `.hide()` and `.text()`.
- Uses `responseText` to extract AJAX server responses.
- Uses `status` and `statusText` for HTTP status information.
- Uses `JSON.stringify()` for other object responses.
- Uses `<pre>` to preserve formatting and line breaks.
- Uses `.text()` to prevent server responses from being interpreted as HTML.
- No global `_Layout.cshtml` or shared JS modifications required.