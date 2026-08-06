// ===================================================================
// Interactive Rating Component — Logic Layer
// Demonstrates: let/const, template literals, string methods,
// conditional logic, strict equality, and console traceability.
// ===================================================================

// --- Element references ---
const ratingCard = document.getElementById("ratingCard");
const thankYouCard = document.getElementById("thankYouCard");
const ratingOptions = document.getElementById("ratingOptions");
const ratingButtons = document.querySelectorAll(".rating-btn");
const errorMessage = document.getElementById("errorMessage");
const submitBtn = document.getElementById("submitBtn");
const selectedRatingPill = document.getElementById("selectedRatingPill");

// --- State ---
// selectedRating starts as an empty string so we can distinguish
// "nothing chosen yet" from a real rating value of 0.
let selectedRating = "";

/**
 * Handles a click on any rating button.
 * Uses dataset (a string) then sanitizes it before storing state.
 */
function handleRatingClick(event) {
  const clickedButton = event.currentTarget;

  // --- String sanitization before processing (Section 15 mechanics) ---
  // dataset values are always strings; trim() guards against any
  // accidental whitespace even though we control the markup here.
  const rawValue = clickedButton.dataset.rating.trim();

  console.log(`[state check] raw button value: "${rawValue}" (truthy: ${Boolean(rawValue)})`);

  selectedRating = rawValue;

  // Clear the "is-selected" class from every button, then apply it
  // only to the one that matches the current selection.
  ratingButtons.forEach((btn) => {
    const isMatch = btn.dataset.rating === selectedRating; // strict string comparison
    btn.classList.toggle("is-selected", isMatch);
    btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
  });

  // Selecting a rating clears any previous error state.
  hideError();

  console.log(`[state check] selectedRating is now: "${selectedRating}"`);
}

/**
 * Shows the validation error state.
 */
function showError() {
  errorMessage.hidden = false;
  ratingOptions.classList.add("has-error");
}

/**
 * Hides the validation error state.
 */
function hideError() {
  errorMessage.hidden = true;
  ratingOptions.classList.remove("has-error");
}

/**
 * Handles the Submit button click.
 * Uses a conditional check (Section 16 mechanics) to block submission
 * when no rating has been selected, using strict equality against "".
 */
function handleSubmit() {
  console.log(`[submit attempt] selectedRating before validation: "${selectedRating}"`);

  // --- Conditional logic engine: block submission if nothing is selected ---
  if (selectedRating === "") {
    console.log("[validation] no rating selected -> triggering error state");
    showError();
    return;
  }

  // --- Strict equality checks to branch on the exact score chosen ---
  // (Demonstrates explicit === comparisons rather than a generic switch.)
  let feedbackTone;
  if (selectedRating === "1" || selectedRating === "2") {
    feedbackTone = "we're sorry to hear that";
  } else if (selectedRating === "3") {
    feedbackTone = "thanks for the honest feedback";
  } else if (selectedRating === "4" || selectedRating === "5") {
    feedbackTone = "glad you had a great experience";
  } else {
    feedbackTone = "thanks for letting us know";
  }

  console.log(`[validation] rating accepted -> tone: ${feedbackTone}`);

  // --- Template literal for the dynamic text output ---
  selectedRatingPill.textContent = `You selected ${selectedRating} out of 5`;

  revealThankYouState();
}

/**
 * Swaps the rating card out for the thank-you card.
 */
function revealThankYouState() {
  ratingCard.hidden = true;
  thankYouCard.hidden = false;
}

// --- Wire up events ---
ratingButtons.forEach((button) => {
  button.addEventListener("click", handleRatingClick);
});

submitBtn.addEventListener("click", handleSubmit);
