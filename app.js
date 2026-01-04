//chapter 05 > Question No: 01
// var a = 10;
// var b = 5;
// var c = a + b;
// document.write("Sum of 10 and 5 is : " + c);

//chapter 05 > Question No: 02
// var a = 10;
// var b = 5;
// var c = a - b;
// document.write("<br>Subtraction of 10 and 5 is : " + c);

// var a = 10;
// var b = 5;
// var c = a * b;
// document.write("<br>Multiplication of 10 and 5 is : " + c);

// var a = 10;
// var b = 5;
// var c = a / b;
// document.write("<br>Division of 10 by 5 is : " + c);

// var a = 10;
// var b = 5;
// var c = a % b;
// document.write("<br>Modulus of 10 and 5 is : " + c);

// chapter 05 > Question No: 03
// var value;
// document.write("Value of Variable is : " + value);
// var value = 10;
// document.write("<br>Value of declared variable is : " + value);
// step1 = ++value;
// document.write("<br>After Incrementation value is : " + step1);
// step2 = value + 7;
// document.write("<br>7 added to " + value + " = " + step2);
// step3 = --step2;
// document.write("<br>After decrement value is : " + step3); 
// step4 = step3 % 3;
// document.write("<br>The remainder is : " + step4); 

// chapter 05 > Question No: 04
// var MovieTicket = 600;
// var quantity = prompt("Enter the quantity of tickets");
// var quantity = 5;
// var answer = MovieTicket * quantity;
// document.write("Total Cost to buy " + quantity + " tickets to a movie is " + answer + "PKR.");

// chapter 05 > Question No: 05
// var Table = prompt();
// document.write(Table + " x 1 = " + (Table * 1) + "<br>");
// document.write(Table + " x 2 = " + (Table * 2)+ "<br>");
// document.write(Table + " x 3 = " + (Table * 3)+ "<br>");
// document.write(Table + " x 4 = " + (Table * 4)+ "<br>");
// document.write(Table + " x 5 = " + (Table * 5)+ "<br>");
// document.write(Table + " x 6 = " + (Table * 6)+ "<br>");
// document.write(Table + " x 7 = " + (Table * 7)+ "<br>");
// document.write(Table + " x 8 = " + (Table * 8)+ "<br>");
// document.write(Table + " x 9 = " + (Table * 9)+ "<br>");
// document.write(Table + " x 10 = " + (Table * 10));

// chapter 05 > Question No: 06
// var TemperatureIn_C = 25;
//convert in Fahrenheit
// var Fahrenheit = (TemperatureIn_C * 9/5) + 32
// document.write(TemperatureIn_C + "°C is in Celsius, after converting it into Fahrenheit it would be = " + Fahrenheit +"°F.<br>");
// var answer = Fahrenheit;
//convert in Celsius.
// var Celcius = (answer - 32) * 5/9;
// document.write("<br>Farhenheit temperature is "+answer+ "°F after converting it into Celsius \nit would be "+Celcius+"°C.");

// chapter 05 > Question No: 07
// var PriceOfItem1 = 650;
// var QuantityOfItem1 = prompt("Enter Quantity of Item 1");
// var PriceOfItem2 = 100;
// var QuantityOfItem2 = prompt("Enter Quantity of Item 2");
// var ShippingCharges = 100;
// var TotalSum1 = PriceOfItem1 * QuantityOfItem1 
// var TotalSum2 = PriceOfItem2 * QuantityOfItem2
// var FinalResult = TotalSum1 + TotalSum2 + ShippingCharges
// document.write("Total Cost of your order is " + FinalResult);


// chapter 05 > Question No: 08
// var TotalMarks=450;
// document.write("Total Marks = " + TotalMarks)
// var ObtainedMarks = 273;
// document.write("<br>OBtained Marks by student = " + ObtainedMarks)
// var Percentage = ObtainedMarks / TotalMarks * 100;
// document.write("<br>Percentage: " + Percentage + "%" );

// chapter 05 > Question No: 09
// var $ = 10;
// document.write("We have " + $ + "$ US Dollar<br>")
// var Riyal = 25;
// document.write("We have " + Riyal + " Saudi Riyals<br>")
// var Pkr = $ * 104.80 + Riyal * 28;
// document.write("Totak currency in PKR: " + Pkr) 

// chapter 05 > Question No: 10
// var num = 5;
// var perform = num + 5 * 10 / 2
// document.write(perform);

// chapter 05 > Question No: 11
// var CurrentYear = 2025;
// var BirthYear = 2003;
// var Age = CurrentYear - BirthYear
// var Age2 = BirthYear - CurrentYear
// document.write("They are either " + Age + " or" + Age2 + " Years old.");

// chapter 05 > Question No: 12
// var Radius = 5;
// document.write("Radius of a circle is: " + Radius);
// var circumference = 2 * Math.PI * Radius;
// document.write("<br>The circumference is: " + circumference);
// var Area = Math.PI * Radius * Radius;
// document.write("<br>The area is: " + Area);

// chapter 05 > Question No: 13
// var FavoriteSnack = "Lays";
// document.write("Favorite Snack: " + FavoriteSnack);
// var MyAge = 15;
// document.write("<br>Current Age: " + MyAge);
// var MaxAge= 65;
// document.write("<br>Estimated Maximum Age: " + MaxAge);
// var EstimatedAmount = 3;
// document.write("<br>Amount of snacks per day: " + EstimatedAmount);
// var RemainingYears = MaxAge - MyAge
// var TotalSnacks = RemainingYears * 365 * EstimatedAmount;
// document.write("<br>You will need " + TotalSnacks + " to last you until the ripe old age of " +  MaxAge);



//  chapter 6-9

// question 01
// var variable = 10;
// document.write("The value of a is: " + variable);  //10

// var step1 = ++variable;
// document.write("<br>The value of ++a is: " + step1);  //11
// document.write("<br>Now the value of a is: " + variable);  //11

// var step2 = variable++;
// document.write("<br>The value of a++ is: " + step2); //11
// document.write("<br>Now the value of a is: " + variable); //12

// var step3 = --variable;
// document.write("<br>The value of --a is: " + step3);  //11
// document.write("<br>Now the value of a is: " + variable); //11

// var step4 = variable--;
// document.write("<br>The value of a-- is: " + step4);  //11
// document.write("<br>Now the value of a is: " + variable); //10

// question 02
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// document.write("a is: 1<br>" + "b is : 0<br>" + "b is: 1<br>" + "b is: 1"); 
// document.write("<br>Final answer is: 1 - 0 + 1 + 1 = " + result);

// question 03
// var name1 = prompt("Enter your name");
// var greet = "Welcome to our page";
// alert(greet + " " + name1);

// question 04
// var input = "Enter any number";
// var defaultNumber = 5;
// var result = prompt(input, defaultNumber);
// document.write(result + " x 1 = " + (result * 1));
// document.write("<br>" + result + " x 2 = " + (result * 2));
// document.write("<br>" + result + " x 3 = " + (result * 3));
// document.write("<br>" + result + " x 4 = " + (result * 4));
// document.write("<br>" + result + " x 5 = " + (result * 5));
// document.write("<br>" + result + " x 6 = " + (result * 6));
// document.write("<br>" + result + " x 7 = " + (result * 7));
// document.write("<br>" + result + " x 8 = " + (result * 8));
// document.write("<br>" + result + " x 9 = " + (result * 9));
// document.write("<br>" + result + " x 10 = " + (result * 10));


// question 05

// document.write("<h3>Subject   Total Marks   Obtained Marks   Percentage</h3>")

// var totalMarks = 100;

// var FirstInput = prompt("Enter first subject name");
// var FirstSubj = FirstInput;
// var obtainedMarks1 = prompt("Enter" + " " + FirstSubj +  " Obtained marks");
// var a =Number(obtainedMarks1);
// var Percentage1 = obtainedMarks1 / totalMarks * 100
// document.write("<br>" + FirstSubj + " " + totalMarks + " " + obtainedMarks1 + " " + Percentage1 + "%");

// var SecondInput = prompt("Enter second subject name");
// var SecondSubj = SecondInput;
// var obtainedMarks2 = prompt("Enter" + " " + SecondSubj + " Obtained marks");
// var b = Number(obtainedMarks2);
// var Percentage2 = obtainedMarks2 / totalMarks * 100
// document.write("<br>" + SecondSubj + " " + totalMarks + " " + obtainedMarks2 + " " + Percentage2 + "%");

// var ThirdInput = prompt("Enter Third subject name");
// var ThirdSubj = ThirdInput;
// var obtainedMarks3 = prompt("Enter" + " " + ThirdSubj +  " Obtained marks");
// var c = Number(obtainedMarks3);
// var Percentage3 = obtainedMarks3 / totalMarks * 100
// document.write("<br>" + ThirdSubj + " " + totalMarks + " " + obtainedMarks3 + " " + Percentage3 + "%");

// var totalMarksSum = totalMarks * 3;
// var totalObtainedMarks = a + b + c;
// var overAllPercentage = (Percentage1 + Percentage2 + Percentage3) / 3;
// document.write("<br>" + totalMarksSum + " " + totalObtainedMarks + " " + overAllPercentage + "%");





