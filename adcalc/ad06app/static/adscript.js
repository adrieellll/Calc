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