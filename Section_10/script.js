function showresult(){
    var a = parseFloat(document.getElementById('a1').value);
    var b = parseFloat(document.getElementById('b1').value);
    var c = parseFloat(document.getElementById('c1').value);

    var d = b * b - 4 * a * c;
    var x1, x2;

    if (d > 0)
    {
        x1 = (-b + Math.sqrt(d)) / 2 * a;
        x2 = (-b - Math.sqrt(d)) / 2 * a;
    }
    else if (d == 0)
    {
        x1 = x2 = -b / (2 * a);
        // x2 = -b / (2 * a);
    }
    else
    {
        x1 = x2 = "No Real Roots"
    }

    document.getElementById('x1').value = x1;
    document.getElementById('x2').value = x2;

}