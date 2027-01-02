`What is a closure?`
```txt
A closure in JavaScript is a function that remembers and can access variables from its outer (lexical) scope, even after the outer function has finished executing.
```   
**Example:**

```javascript
function outer() {
    let count = 0;

    return function inner() {
        count++;
        console.log(count);
    };
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
```
- `inner()` remembers the `count` variable even after `outer()` has finished executing.