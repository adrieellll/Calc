# Ex.06 Design of a Standard Calculator
## Date:05-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :

```
calc.html

<html>
    <head>
        <title>SIMPLE CALCULATOR</title>
        <link rel="stylesheet" href="style.css">
        <script src="adscript.js"></script>
    </head>
    <body>
        <div class="container">
        <input type="text" disabled id="display">
        <br><br>
            <div class="parent">
                <div class="child">
                <button onclick="Append('1')">1</button>
            </div>
            <div class="child">
                <button onclick="Append('2')">2</button>
            </div>
            <div class="child">
                <button onclick="Append('3')">3</button>
            </div>
            <div class="child">
                <button onclick="Append('+')">+</button>
            </div>
            </div>
            <br>
            <div class="parent">
            <div class="child">
                <button onclick="Append('4')">4</button>
            </div>
            <div class="child">
                <button onclick="Append('5')">5</button>
            </div>
            <div class="child">
                <button onclick="Append('6')">6</button>
            </div>
            <div class="child">
                <button onclick="Append('-')">-</button>
            </div>
            </div>
            <br>
            <div class="parent">
            <div class="child">
                <button onclick="Append('7')">7</button>
            </div>
            <div class="child">
                <button onclick="Append('8')">8</button>
            </div>
            <div class="child">
                <button onclick="Append('9')">9</button>
            </div>
            <div class="child">
                <button onclick="Append('*')">*</button>
            </div>
            </div>
            <br>
            <div class="parent">
            <div class="child">
                <button onclick="Result()">=</button>
            </div>
            <div class="child">
                <button onclick="Append('0')">0</button>
            </div>
            <div class="child">
                <button onclick="cleardp()">AC</button>
            </div>
            <div class="child">
                <button onclick="Append('/')">/</button>
            </div>
            </div>
        </div>
        <h2>ADRIEL DENNIS M--[26012668]</h2>

    </body>
</html>

adscript.js

function Append(value)
{
    document.getElementById('display').value+=value;
}

function cleardp()
{
    document.getElementById('display').value="";
}
function Result()
{
    var expr=document.getElementById('display').value;
    document.getElementById('display').value=eval(expr);
}

style.css

.container
{
    border: 3px solid black;
    width: 20%;
    padding: 10px;
    background: linear-gradient(70deg,black, deepskyblue, cyan);
    border-radius: 10px;
}
button
{
    border-radius: 50%;
    border: 3px solid black;
    box-shadow: 1px 2px black;
}
.parent
{
    display: flex;
    justify-content: space-evenly;
}

```
## OUTPUT:
![alt text](image.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
