document.write('<h2>1. Declare 3 variables in one statement</h2>');
let fullName = "Suhaib Ajaz", age = "23", school = "Saylani";
document.write('My Full name is: <strong>' + fullName + '</strong> , my age is: <strong>' + age + '</strong> and I studied in <strong>' + school + '</strong>.' );


document.write('<h2>2. Declare 5 legal variable names</h2>');
let myName, $price, _count, userAge, total_Amount;
document.writeln('<strong>let</strong> myName <br>');
document.writeln('<strong>let</strong> $price <br>');
document.writeln('<strong>let</strong> _count <br>');
document.writeln('<strong>let</strong> userAge <br>');
document.writeln('<strong>let</strong> total_Amount;');


document.write('<h2>2. Declare 5 illegal variable names</h2>')
document.writeln('<strong>let</strong> 123name <br>');
document.writeln('<strong>let</strong> my-name <br>');
document.writeln('<strong>let</strong> var <br>');
document.writeln('<strong>let</strong> alert <br>');
document.writeln('<strong>let</strong> user name ');

document.write('<h2>3. Display in browser</h2>')
document.write("<h2>Rules for naming JS variables</h2>");
document.write("Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariable <br>");
document.write("Variables must begin with a letter, $ or _. For example: $name, _name or name <br>");
document.write("Variable names are case sensitive <br>");
document.write("Variable names should not be JS keywords");