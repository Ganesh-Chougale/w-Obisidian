`What is type coercion in JavaScript and when does it happen?`
```txt
Type coercion is JavaScript mechanism where it converts the one datatype into another.
```
```js
console.log([] + []);  // output: "" (empty string)
console.log(true + 1); // output: 2
console.log("10" + 4); // output: 104
console.log(10 + "4"); // output: 104
console.log("10" - 4); // output: 6 (any other operator than + converts both side to int or decimal)
console.log("10" * 4); // output: 40
console.log("10" / 2); // output: 5
```  
- Empty arrays convert to empty strings when converted to primitives.
- `true` converts to `1`, and `false` converts to `0` in numeric operations.
- `+` can perform string concatenation(if one of operands is string) or numeric addition(if both operands are int or float).
- `-,` `*`, `/` generally convert operands to numbers.