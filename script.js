// Find the button and message on the page
const button = document.getElementById("myButton");
const message = document.getElementById("message");

// When the button is clicked, run this function
button.addEventListener("click", function () {
  message.textContent = "🎉 You clicked the button! Great job!";
});