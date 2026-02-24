 // 1. Ask the user for their first and last name using prompt()
        const firstName = prompt("Please enter your first name:");
        const lastName = prompt("Please enter your last name:");

        // Ensure names were entered before proceeding
        if (firstName !== null && lastName !== null) {

            // (a) Display the full name using Concatenation
            const fullNameConcatenation = "Full Name (Concatenation): " + firstName + " " + lastName;
            
            // Display using an alert box
            alert(fullNameConcatenation);
            
            // Display in the HTML element
            document.getElementById("outputConcatenation").innerHTML = "<p>" + fullNameConcatenation + "</p>";

            // (b) Display the full name using Template Literals
            const fullNameTemplateLiterals = `Full Name (Template Literals): ${firstName} ${lastName}`;

            // Display using an alert box
            alert(fullNameTemplateLiterals);

            // Display in the HTML element
            document.getElementById("outputTemplateLiterals").innerHTML = "<p>" + fullNameTemplateLiterals + "</p>";

        } else {
            alert("Names were not entered. Cannot display the full name.");
        }


         function checkAge() {
            let age = document.getElementById("ageInput").value;
            let result = "";
            if (age < 13) {
                result = "You are a child";
            } else if (age >= 13 && age <= 19) {
                result = "You are a teenager";
            } else {
                result = "You are an adult";
            }
            document.getElementById("result").innerHTML = result;
        }



//         public class PrintEvenNumbersB {
//     public static void main(String[] args) {
//         System.out.println("Even numbers between 1 and 10 (Method B):");
//         for (int i = 2; i <= 10; i += 2) {
//             System.out.println(i);
//         }
//     }
// }


// public class PrintEvenNumbersA {
//     public static void main(String[] args) {
//         System.out.println("Even numbers between 1 and 10 (Method A):");
//         for (int i = 1; i <= 10; i++) {
//             if (i % 2 == 0) {
//                 System.out.println(i);
//             }
//         }
//     }
// }
//     //     public class PrintNumbers {
//     // public static void main(String[] args) {
//     //     System.out.println("Numbers from 1 to 10:");
//     //     for (int i = 1; i <= 10; i++) {
//     //         System.out.println(i);
//     //     }
//     // }
// }


// Function definition
function greet(name) {
  return "Hello, " + name + "!";
}

// Function call and output
console.log(greet("AI Assistant")); 
// Output: "Hello, AI Assistant!"

function greetDeclaration(name) {
  return "Hello, " + name + "!";
}
console.log(greetDeclaration("AI Assistant"));
const greetExpression = function(name) {
  return "Hello, " + name + "!";
};

console.log(greetExpression("AI Assistant"));


// Function to return the sum of two numbers
        function addNumbers(a, b) {
            return a + b;
        }

        // Function to prompt for input, call the addNumbers function, and show the result
        function calculateAndDisplaySum() {
            // Ask the user to enter two numbers using prompt()
            const num1String = prompt("Enter the first number:");
            const num2String = prompt("Enter the second number:");

            // Convert the input strings to integers using parseInt()
            const num1 = parseInt(num1String);
            const num2 = parseInt(num2String);

            // Check if the inputs are valid numbers
            if (!isNaN(num1) && !isNaN(num2)) {
                // Pass the numbers to the function and store the result
                const sum = addNumbers(num1, num2);

                // Show the result with alert()
                alert("The sum of " + num1 + " and " + num2 + " is: " + sum);
            } else {
                // Alert if the input is invalid
                alert("Invalid input. Please enter valid numbers.");
            }
        }
//  

let numbers = [10, 30, 40, 60, 80]

// access first element
console.log(numbers[0]);  // 10

// access third element
console.log(numbers[2]);  // 40
let dailyActivities = ["eat", "sleep"];

// add an element at the end
// dailyActivities.push("exercise");

// console.log(dailyActivities);

// // Output: [ 'eat', 'sleep', 'exercise' ]

// let dailyActivities = ["eat", "sleep"];

// // add an element at the beginning
// dailyActivities.unshift("work"); 

// console.log(dailyActivities);

// // Output: [ 'work', 'eat', 'sleep' ]

// let numbers = [1, 2, 3, 4, 5];

// // remove one element
// // starting from index 2
// numbers.splice(2, 1);

// console.log(numbers);

// Output: [ 1, 2, 4, 5 ];

 // Function for the "Click Me" button
        function showAlert() {
            alert("Button was clicked!");
        }

        // Function for the "Add Item" button
        function addItem() {
            const list = document.getElementById("itemList");
            const newItem = document.createElement("li");
            // Count existing items to name the new one
            const itemCount = list.getElementsByTagName("li").length + 1;
            newItem.textContent = "Item " + itemCount;
            list.appendChild(newItem);
        }

        // Function for the "Remove Item" button
        function removeItem() {
            const list = document.getElementById("itemList");
            // Check if there are items to remove
            if (list.lastChild) {
                list.removeChild(list.lastChild);
            } else {
                alert("No more items to remove!");
            }
        }

        // Event Listeners to attach functions to buttons
        document.getElementById("alertButton").addEventListener("click", showAlert);
        document.getElementById("addItemButton").addEventListener("click", addItem);
        document.getElementById("removeItemButton").addEventListener("click", removeItem);