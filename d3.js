// Select elements from the HTML file
const colorInput = document.getElementById('colorInput');
const changeBgButton = document.getElementById('changeBgButton');
const textInput = document.getElementById('textInput');
const updateTextButton = document.getElementById('updateTextButton');
const colorBox = document.getElementById('colorBox');
const contentParagraph = document.getElementById('contentParagraph');

// Function to change the background color of the div
function changeBackground() {
    const colorName = colorInput.value.trim(); // Get the color name and remove whitespace

    if (colorName === '') {
        alert("Please enter a color name!");
        return;
    }

    // Try to apply the color to test if it's a valid color name
    const tempDiv = document.createElement('div');
    tempDiv.style.backgroundColor = colorName;

    // Check if the browser recognized the color name
    // If the computed color is empty/invalid, show an alert
    if (tempDiv.style.backgroundColor === '') {
        alert("Invalid color name!");
    } else {
        colorBox.style.backgroundColor = colorName; // Apply the valid color
    }
}

// Function to update the text content of the div
function updateText() {
    const newText = textInput.value.trim(); // Get the new text and remove whitespace

    if (newText === '') {
        alert("Please enter some text!");
        return;
    }

    contentParagraph.textContent = newText; // Update the text content
}

// Add event listeners to the buttons
changeBgButton.addEventListener('click', changeBackground);
updateTextButton.addEventListener('click', updateText);
