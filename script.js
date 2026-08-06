
//Element references
const ratingCard = document.getElementById("ratingCard");
const thankYouCard = document.getElementById("thankYouCard");
const ratingOptions = document.getElementById("ratingOptions");
const ratingButtons = document.querySelectorAll(".rating-btn");
const errorMessage = document.getElementById("errorMessage");
const submitBtn = document.getElementById("submitBtn");
const selectedRatingPill = document.getElementById("selectedRatingPill");

let selectedRating = "";


function handleRatingClick(event) {
  const clickedButton = event.currentTarget;

  const rawValue = clickedButton.dataset.rating.trim();

  console.log(`[state check] raw button value: "${rawValue}" (truthy: ${Boolean(rawValue)})`);

  selectedRating = rawValue;

  ratingButtons.forEach((btn) => {
    const isMatch = btn.dataset.rating === selectedRating; // strict string comparison
    btn.classList.toggle("is-selected", isMatch);
    btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
  });

  hideError();

  console.log(`[state check] selectedRating is now: "${selectedRating}"`);
}

function showError() {
  errorMessage.hidden = false;
  ratingOptions.classList.add("has-error");
}

function hideError() {
  errorMessage.hidden = true;
  ratingOptions.classList.remove("has-error");
}

function handleSubmit() {
  console.log(`[submit attempt] selectedRating before validation: "${selectedRating}"`);

  if (selectedRating === "") {
    console.log("[validation] no rating selected -> triggering error state");
    showError();
    return;
  }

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

  selectedRatingPill.textContent = `You selected ${selectedRating} out of 5`;

  revealThankYouState();
}

function revealThankYouState() {
  ratingCard.hidden = true;
  thankYouCard.hidden = false;
}


ratingButtons.forEach((button) => {
  button.addEventListener("click", handleRatingClick);
});

submitBtn.addEventListener("click", handleSubmit);
