### **By ID**
- `JavaScript (Vanilla):`
```javascript
console.log(document.getElementById("IdName").value);
```
- `jQuery:`
```javascript
console.log($("#IdName").val());
console.log($("#IdName").html());
```

### **By Class**
- `JavaScript (Vanilla):`
```javascript
console.log(document.getElementsByClassName("className")[0].value);
```
- `jQuery:`
```javascript
console.log($(".className").first().val());
console.log($(".className").first().html());
```
Note: `.html()` returns the inner HTML of the first matched element. It does not return the element's value.

### **By Universal Query Selector**
- `JavaScript (Vanilla):`
```javascript
console.log(document.querySelector("#IdName"));
console.log(document.querySelector(".className"));
```
You can also retrieve values directly:
```javascript
console.log(document.querySelector("#IdName").value);
console.log(document.querySelector(".className").value);
```

### **Important distinctions**
| Method                     | Returns                           |
| -------------------------- | --------------------------------- |
| `.value`                   | Form control's current value      |
| `.val()`                   | jQuery equivalent of `.value`     |
| `.innerHTML`               | Inner HTML content                |
| `.html()`                  | jQuery equivalent of `.innerHTML` |
| `querySelector()`          | First matching DOM element        |
| `getElementsByClassName()` | Collection of matching elements   |

If you want to retrieve the `visible text` of an element:
```javascript
console.log(document.getElementById("IdName").textContent);
console.log($("#IdName").text());
```