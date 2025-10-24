from js import document
from pyodide.ffi import create_proxy

def add_numbers(event):
    try:
        a_val = document.getElementById("a").value
        b_val = document.getElementById("b").value

        if a_val == "" or b_val == "":
            document.getElementById("py-result").innerHTML = "<span style='color:red;'>Enter both numbers</span>"
            return

        a = float(a_val)
        b = float(b_val)
        result = a + b

        document.getElementById("py-result").innerHTML = f"<strong>{a} + {b} = {result}</strong>"

    except Exception as e:
        document.getElementById("py-result").innerHTML = f"<span style='color:red;'>Error: {e}</span>"

def setup():
    calculate_btn = document.getElementById("calculate-btn")
    calculate_btn.addEventListener("click", create_proxy(add_numbers))

setup()
