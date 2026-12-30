## 1. Install `pyperclip`  
```sh
python -m pip install pyperclip
```  
verify
```sh
python -m pip show pyperclip
```

#### `output`:  
```sh
Name: pyperclip
Version: 1.11.0
Summary: A cross-platform clipboard module for Python. (Only handles plain text for now.)
Home-page: https://github.com/asweigart/pyperclip
Author:
Author-email: Al Sweigart <al@inventwithpython.com>
License: BSD
Location: C:\Users\Administrator\AppData\Local\Programs\Python\Python314\Lib\site-packages
Requires:
Required-by:
```
## 2. use `pyperclip`  
```py
import pyperclip as ppr
ppr.copy("Hello World!")
ppr.paste()
```
#### `output`:  
```sh
'Hello World!'
```
