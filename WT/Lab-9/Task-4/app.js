$(function () {
  $("#loadEmployees").on("click", function () {
    $("#status").text("Loading employees...").removeClass("error");
    $("#employeeRows").empty();
    $("#average").text("");

    $.getJSON("employees.json")
      .done(function (employees) {
        console.log("Employees loaded:", employees);
        let totalSalary = 0;
        for (const employee of employees) {
          const row = $("<tr>");
          row.append($("<td>").text(employee.id));
          row.append($("<td>").text(employee.name));
          row.append($("<td>").text(employee.department));
          row.append($("<td>").text(employee.salary));
          $("#employeeRows").append(row);
          totalSalary = totalSalary + employee.salary;
        }

        if (employees.length > 0) {
          const average = totalSalary / employees.length;
          $("#average").text(
            "Average employee salary: Rs. " + average.toFixed(2),
          );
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
