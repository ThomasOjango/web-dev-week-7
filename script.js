// Function demonstrating scope, parameters, return values
function toggleCard(cardElement) {
  // Parameter: cardElement
  // Scope: inside function
  cardElement.classList.toggle("flipped");

  // Return value: message string
  return cardElement.classList.contains("flipped")
    ? "Card is flipped!"
    : "Card is reset!";
}

// Function to add bounce animation to button
function triggerButtonAnimation(buttonElement) {
  buttonElement.classList.add("bounce");
  // Remove class after animation ends to reuse
  setTimeout(() => buttonElement.classList.remove("bounce"), 600);
}

// Select elements
const card = document.getElementById("myCard");
const button = document.getElementById("animateBtn");

// Event listeners
card.addEventListener("click", () => {
  let result = toggleCard(card); // Calling function with return value
  console.log(result); // Output message to console
});

button.addEventListener("click", () => {
  triggerButtonAnimation(button); // Call bounce function
});
