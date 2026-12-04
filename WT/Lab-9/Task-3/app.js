$(function () {
  $("#loadEmployees").on("click", function () {
    $("#status").text("Loading employees...").removeClass("error");
    $("#employeeRows").empty();

    $.getJSON("employees.json")
      .done(function (employees) {
        console.log("Employees loaded:", employees);
        for (const employee of employees) {
          const row = $("<tr>");
          row.append($("<td>").text(employee.id));
          row.append($("<td>").text(employee.name));
          row.append($("<td>").text(employee.department));
          row.append($("<td>").text(employee.salary));
          $("#employeeRows").append(row);
        }

        $("#status").text("Employees loaded successfully.");
      })
      .fail(function () {
        $("#status").addClass("error");
        $("#status").text(
          "Could not load employees. Please try again using a local server.",
        );
      });
  });
});
