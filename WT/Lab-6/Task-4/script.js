function calculateGrade() {
  // Get the input value
  const score = Number(document.getElementById("scoreInput").value);

  // Get the result div
  const result = document.getElementById("gradeResult");

  let grade;
  let message;

  // Check for empty or invalid input
  if (
    document.getElementById("scoreInput").value.trim() === "" ||
    !Number.isFinite(score) ||
    score < 0 ||
    score > 100
  ) {
    result.textContent = "Please enter a valid score between 0 and 100.";

    result.style.backgroundColor = "#fee2e2";
    result.style.color = "#991b1b";

    return;
  }

  // Determine the letter grade
  if (score >= 90) {
    grade = "A";
    message = "Excellent Work!";

    result.style.backgroundColor = "#bbf7d0";
    result.style.color = "#166534";
  } else if (score >= 80) {
    grade = "B";
    message = "Very Good!";

    result.style.backgroundColor = "#dcfce7";
    result.style.color = "#166534";
  } else if (score >= 70) {
    grade = "C";
    message = "Good Work!";

    result.style.backgroundColor = "#fef08a";
    result.style.color = "#854d0e";
  } else if (score >= 60) {
    grade = "D";
    message = "Needs Improvement.";

    result.style.backgroundColor = "#fed7aa";
    result.style.color = "#9a3412";
  } else {
    grade = "F";
    message = "Failed. Keep Practicing!";

    result.style.backgroundColor = "#fecaca";
    result.style.color = "#991b1b";
  }

  // Display the result
  result.textContent =
    "Score: " + score + " -> Grade: " + grade + " (" + message + ")";

  // Add spacing and styling
  result.style.padding = "15px";
  result.style.marginTop = "20px";
  result.style.borderRadius = "8px";
}
