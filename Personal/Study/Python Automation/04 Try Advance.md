## 1. Catching Multiple Error Types
What if someone passes "hello" instead of 0 into your divide42 function? That causes a TypeError, not a ZeroDivisionError. You can stack multiple except blocks to handle each problem differently.
```python
def divide42(num):
    try:
        return 42 / num
    except ZeroDivisionError:
        return "Error: Cannot divide by 0"
    except TypeError:
        return "Error: Please provide a number, not text"

print(divide42(0))       # Error: Cannot divide by 0
print(divide42("hello")) # Error: Please provide a number, not text
print(divide42(2)) 
```
#### `output`:  
```sh
ERROR!
Error: Cannot divide by 0
Error: Please provide a number, not text
21.0
```

## 2. The else Block (Runs ONLY If No Error Happened)
Use else for code that should run only when the try block succeeds. This keeps your try block small and focused on the risky line.
```python
def safe_divide(num):
    try:
        result = 42 / num
    except ZeroDivisionError:
        print("Failed: Division by zero.")
    else:
        # Runs only if 42 / num worked without errors
        print(f"Success! The answer is {result}")

safe_divide(0)  # Failed: Division by zero.
safe_divide(2)  # Success! The answer is 21.0
```
#### `output`:  
```sh
Failed: Division by zero.
Success! The answer is 21.0
```

## 3. The finally Block (ALWAYS Runs, Error or Not)
finally is used for cleanup tasks (like closing a file or database connection) that must happen whether your code crashed or succeeded—even if there is a return statement inside try.
```python
def read_data(num):
    try:
        print("Opening connection...")
        return 42 / num
    except ZeroDivisionError:
        print("Error happened during calculation.")
        return None
    finally:
        # This ALWAYS executes before the function exits
        print("Closing connection (Cleanup complete).")

print("Result:", read_data(0))
```
#### `output`:  
```sh
Opening connection...
Error happened during calculation.
Closing connection (Cleanup complete).
Result: None
```

## 4. Raising Your Own Errors (raise) & Capturing Details (as e)

Sometimes Python won't see a math error, but the input breaks your business rules (like negative age or negative price). You can manually trigger an error with raise and inspect the exact error message using as e.
```python
def set_age(age):
    try:
        if age < 0:
            raise ValueError("Age cannot be negative!")
        print(f"Age set to {age}")
    except ValueError as e:
        print(f"Validation failed: {e}")

set_age(-5)  # Validation failed: Age cannot be negative!
set_age(5) 
```
#### `output`:  
```sh
Validation failed: Age cannot be negative!
Age set to 5
```