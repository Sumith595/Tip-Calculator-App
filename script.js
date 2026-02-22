// Get all the input elements - MATCHING HTML IDS
const billInput = document.getElementById('bill');
const customTipInput = document.getElementById('custom-tip');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('#tip-display button');
const tipAmountDisplay = document.querySelector('#tip-amount .amount');
const totalDisplay = document.querySelector('#total .amount');
const resetButton = document.getElementById('reset');
const peopleError = document.getElementById('people-error');

// Track selected tip percentage
let selectedTip = 0;

// Add click event listeners to tip buttons
tipButtons.forEach(button => {
  button.addEventListener('click', function() {
    // Remove active class from all buttons
    tipButtons.forEach(btn => btn.classList.remove('active'));
    // Add active class to clicked button
    this.classList.add('active');
    // Set selected tip
    selectedTip = parseFloat(this.getAttribute('data-tip'));
    // Clear custom input
    customTipInput.value = '';
    // Calculate and update results
    calculateTip();
  });
});

// Custom tip input
customTipInput.addEventListener('input', function() {
  // Remove active class from all buttons when custom is used
  tipButtons.forEach(btn => btn.classList.remove('active'));
  // Set selected tip from custom input
  selectedTip = parseFloat(this.value) || 0;
  // Calculate and update results
  calculateTip();
});

// Bill input
billInput.addEventListener('input', calculateTip);

// People input with validation
peopleInput.addEventListener('input', function() {
  const peopleValue = parseFloat(this.value);
  if (peopleValue === 0 || isNaN(peopleValue)) {
    peopleError.textContent = "Can't be zero";
  } else {
    peopleError.textContent = '';
  }
  calculateTip();
});

// Reset button
resetButton.addEventListener('click', function() {
  billInput.value = '';
  customTipInput.value = '';
  peopleInput.value = '';
  selectedTip = 0;
  peopleError.textContent = '';
  tipButtons.forEach(btn => btn.classList.remove('active'));
  
  tipAmountDisplay.textContent = '$0.00';
  totalDisplay.textContent = '$0.00';
});

// Main calculation function
function calculateTip() {
  const bill = parseFloat(billInput.value) || 0;
  const people = parseFloat(peopleInput.value) || 0;
  const tip = selectedTip;

  // Prevent division by zero
  if (people === 0) {
    tipAmountDisplay.textContent = '$0.00';
    totalDisplay.textContent = '$0.00';
    return;
  }

  // Calculate tip amount per person
  const tipAmount = (bill * tip / 100) / people;
  // Calculate total per person
  const totalPerPerson = (bill / people) + tipAmount;

  // Display results (formatted to 2 decimal places)
  tipAmountDisplay.textContent = '$' + tipAmount.toFixed(2);
  totalDisplay.textContent = '$' + totalPerPerson.toFixed(2);
}
