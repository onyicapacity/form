// // const { createElement } = require("react");

// // const addtaskbtn =document.getElementById("addtask");
// // const tasklist = document.getElementById("tasklist");

// // const taskinput = document.getElementById("taskinput");


// // addtaskbtn.addEventListener("click" ,function(){
// //     const taskvalue =taskinput.ariaValueMax;

// //     if(taskvalue=== "") {
// //         alert("please enter a break");
// //         return;
// //     }


// //     const li = document.createElement("li");
// //     li.textContent=taskvalue;

// //     // mark completed task
// //     li.addEventListener("click",function(){
// //         li.classList.toggle("completed");
// //     });



// // // delete button 
// // const deletebtn = createElement("button");
// // deletebtn.addEventListener ="delete";


// // deletebtn.addEventListener("click",function (){
// //     li.remove();
// // });

// // li.appendChild(deletebtn);
// // tasklist.appendChild(li);

// // taskinput.value =";"


    
// });

  const taskInput = document.getElementById('taskinput');
        const addTaskButton = document.getElementById('addtask');
        const taskList = document.getElementById('tasklist');

        addTaskButton.addEventListener('click', () => {
            const taskText = taskInput.value.trim();
            if (taskText !== '') {
                const listItem = document.createElement('li');
                listItem.textContent = taskText;
                taskList.appendChild(listItem);
                taskInput.value = '';
            }
        });
        
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  const usernameValue = username.value.trim();
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  const isValid = true;

  // CLEAR MESSAGE
  message.textContent = "";

  // USERNAME VALIDATION
  if (usernameValue === "") {
    username.classList.add("error");
    username.classList.remove("success");
    isValid = false;
  } else {
    username.classList.remove("error");
    username.classList.add("success");
  }

  // EMAIL VALIDATION
  if (emailValue === "") {
    email.classList.add("error");
    email.classList.remove("success");
    isValid = false;
  } else {
    email.classList.remove("error");
    email.classList.add("success");
  }

  // PASSWORD VALIDATION
  if (passwordValue.length < 6) {
    password.classList.add("error");
    password.classList.remove("success");
    message.textContent = "Password must be at least 6 characters long.";
    message.style.color = "red";
    isValid = false;
  } else {
    password.classList.remove("error");
    password.classList.add("success");
  }

  if (isValid) {
    message.textContent = "Registration successful!";
    message.style.color = "green";
  }
});


function checkPasswordMatch() {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;
    const errorMessage = document.getElementById("error_message");
    const matchMessage = document.getElementById("match_message");

    if (confirmPassword.length === 0) {
        // Hide messages if the confirm password field is empty
        errorMessage.style.display = "none";
        matchMessage.style.display = "none";
    } else if (password !== confirmPassword) {
        // Show error if not matching
        errorMessage.style.display = "inline";
        matchMessage.style.display = "none";
    } else {
        // Show match message if matching
        errorMessage.style.display = "none";
        matchMessage.style.display = "inline";
    }
}

function validateForm(event) {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!"); // Use alert or the inline message
        event.preventDefault(); // Prevent the form from submitting
        return false;
    }
    
    // If you use an alert, you can remove the inline message logic from checkPasswordMatch
    alert("Form Submitted Successfully!");
    return true; // Allow form submission
}

