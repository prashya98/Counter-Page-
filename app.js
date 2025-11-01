let count = 0;
const countDisplay = document.getElementById("count");
const errorText = document.getElementById("error");
const decrementBtn = document.getElementById("decrement");
const incrementBtn = document.getElementById("increment");
const clearBtn = document.getElementById("clear");

// Initially hide the clear button
clearBtn.style.display = "none";

incrementBtn.addEventListener("click", () => {
  count++;
  countDisplay.innerHTML = count;
  errorText.style.display = "none"; // hide error if visible

  // show clear button only when count > 0
  if (count > 0) {
    clearBtn.style.display = "inline-block";
  }
});

decrementBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    countDisplay.innerHTML = count;
    errorText.style.display = "none";
  } else {
    // show error message
    errorText.style.display = "block";
  }

  // hide clear button if count = 0
  if (count === 0) {
    clearBtn.style.display = "none";
  }
});

clearBtn.addEventListener("click", () => {
  count = 0;
  countDisplay.innerHTML = count;
  clearBtn.style.display = "none";
  errorText.style.display = "none";
});
