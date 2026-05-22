// Problem 1
// document.writeln(`<h2> Problem 1 <h2>`);
// let currentDate = new Date();
// document.writeln(` ${currentDate} <br>`);

// Problem 2
// document.writeln(`<h2> Problem 2 <h2> <br>`);
// let Month = new Date().toLocaleString("default" , {month: "long"});
// alert(`Current Month ${Month}`);

// Problem 3
// let day = new Date().toLocaleString("defult" , {weekday: "short"});
// document.writeln(`Today is ${day}`);

// Problem 4
// let weekDay = 6;
// if(weekDay === 0 || weekDay === 6){
//     document.writeln(`Its Fun Day`);
// }

// Problem 5
// let todayDate = new Date().getDate();
// let message = "";
// if(todayDate < 16){
//     message="First Fifteen Days of the Month";
// }else{
// message="Last  Fifteen Days of the Month";
// }
// alert(message);

// Problem 6
// let currentdate2 = new Date();
// document.writeln(`${currentdate2} <br>`);

// let mssince1 = current.getTime();
// let mssince2 = mssince1 / (1000 * 60);

//     document.writeln(`Current Date ${currentdate2}`);
//     document.writeln(`Elapsed millisecond since January1,1970: ${mssince1}<br>`);
//     document.writeln(`Elapsed minutes since January1,1970: ${mssince2}<br>`);

// Problem 7
// let currentHours = new Date().getHours();
// // let period = "";
// if(currentHours > 12){
//     alert ("Its AM");
// }else{
//     alert(`Its Pm`);
// }

// Problem 8
// let laterdate = new Date (2020,11,31,);
// document.writeln(`${laterdate} <br>`)

// Problem 9
// // ramadan Date
// let prevoiousDate = new Date(2015 ,5,18);
// // Ajj ki date
// let todayDate = new Date();
// // milisecond main karna 
// document.writeln(`${prevoiousDate} <br>`);
// document.writeln(`${todayDate} <br>`);
// // milliseconds 
// let add =  todayDate - prevoiousDate;
// // milliseconds ko days main convert karna
// days =  Math.floor(add /(1000 * 60 * 60 * 24));

// // alert(days);
// document.writeln(`${days} Days have passed since 1st Ramadan  <br>`);

// Problem 10
letreferenceDate = new Date("January 1, 2015");
letsecondsDiff = Math.floor((currentDate.getTime() - referenceDate.getTime()) / 1000);
alert(`Elapsed seconds since January 1, 2015: ${secondsDiff}`);

// Problem 11 
letcurrentHour = currentDate.getHours();
letoneHourBack = new Date(currentDate);
oneHourBack.setHours(currentHour - 1);
document.writeln(`Updated Date (1 hour back): ${oneHourBack}<br>`);


// Problem 12 
lethundredYearsBack = new Date(currentDate);
hundredYearsBack.setFullYear(currentDate.getFullYear() - 100);
document.writeln(`Date 100 years back: ${hundredYearsBack}<br>`);


// Problem 13 
letuserAge = Number(prompt("Enter your age:"));
letbirthYear = currentDate.getFullYear() - userAge;
alert(`Your birth year is: ${birthYear}`);


// Problem 14 (Bill Generator)
letcustomerName = "ABC Customer";
letcurrentMonthName = currentDate.toLocaleString('default', { month: 'long' });

letnumberOfUnits = 100;
letchargesPerUnit = 10;

letnetAmountPayable = numberOfUnits * chargesPerUnit;
letlatePaymentSurcharge = 50;
letgrossAmountPayable = netAmountPayable + latePaymentSurcharge;

document.writeln(`<h2>K-Electric Bill</h2>`);
document.writeln(`<p>Customer Name: ${customerName}</p>`);
document.writeln(`<p>Month: ${currentMonthName}</p>`);
document.writeln(`<p>Number of Units: ${numberOfUnits}</p>`);
document.writeln(`<p>Charges per Unit: ${chargesPerUnit}</p>`);
document.writeln(`<p>Net Amount Payable (within due date): ${netAmountPayable.toFixed(2)}</p>`);
document.writeln(`<p>Late Payment Surcharge: ${latePaymentSurcharge.toFixed(2)}</p>`);
document.writeln(`<p>Gross Amount Payable (after due date): ${grossAmountPayable.toFixed(2)}</p>`);

