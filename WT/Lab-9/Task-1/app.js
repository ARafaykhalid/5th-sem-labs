$(function () {
  $("#welcome").text("Welcome to the student information panel.");
  $(".details").html(
    "<strong>Student:</strong> Abdul Rafay Khalid<br><strong>Program:</strong> BSSW",
  );
  $("h1").css("color", "#235b92");

  $("#changeHeading").on("click", function () {
    $("h1").text("Student Information Updated");
  });
  $("#changeColor").on("click", function () {
    $("main").css("background-color", "#e4f3e8");
    $(".details").css("color", "#174c2a");
  });
  $("#toggleText").on("click", function () {
    $(".details").toggle();
  });
});
