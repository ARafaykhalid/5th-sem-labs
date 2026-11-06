function showDay() {
  const dayNumber = Number(document.getElementById("dayNumber").value);
  const result = document.getElementById("result");

  let dayName;

  // Switch statement to find the day name
  switch (dayNumber) {
    case 1:
      dayName = "Monday";
      break;

    case 2:
      dayName = "Tuesday";
      break;

    case 3:
      dayName = "Wednesday";
      break;

    case 4:
      dayName = "Thursday";
      break;

    case 5:
      dayName = "Friday";
      break;

    case 6:
      dayName = "Saturday";
      break;

    case 7:
      dayName = "Sunday";
      break;

    default:
      dayName = "Invalid day number! Please enter 1-7.";
  }

  // Update the DOM
  result.textContent = dayName;

  // Change text color
  if (dayNumber >= 1 && dayNumber <= 7) {
    result.style.color = "green";
  } else {
    result.style.color = "red";
  }
}
