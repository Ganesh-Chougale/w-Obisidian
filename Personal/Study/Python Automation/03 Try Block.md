## 1. Without Try block
```py
def devide42(num):
    return 42/num

print(devide42(1))
print(devide42(2))
print(devide42(0))
print(devide42(3))
```
#### `output`:  
```sh
42.0
21.0
ERROR!
Traceback (most recent call last):
  File "<main.py>", line 6, in <module>
  File "<main.py>", line 2, in devide42
ZeroDivisionError: division by zero
```
it stopped at 3rd print & gave `ZeroDivisionError` error  
## 2. using Try block
```py
def devide42(num):
    try:
        return 42/num
    except ZeroDivisionError:
        print("Cannot devide by 0")

print(devide42(1))
print(devide42(2))
print(devide42(0))
print(devide42(3))
```
#### `output`:  
```sh
42.0
21.0
Cannot devide by 0
None
14.0
```
here it didnt blocked the logic, it gave the explicit message => returned `none` & continued.