$(function () {
  $("#loadDashboard").on("click", function () {
    $("#dashboard").hide();
    $("#loading").show();
    $("#status").text("").removeClass("error");

    const employeeRequest = $.getJSON("employees.json");
    const departmentRequest = $.getJSON("departments.json");

    $.when(employeeRequest, departmentRequest)
      .done(function (employeeResponse, departmentResponse) {
        const employees = employeeResponse[0];
        const departments = departmentResponse[0];

        $("#employeeCount").text(employees.length);
        $("#departmentCount").text(departments.length);
        $("#employeeRows").empty();

        for (const employee of employees) {
          const row = $("<tr>");
          row.append($("<td>").text(employee.id));
          row.append($("<td>").text(employee.name));
          row.append($("<td>").text(employee.department));
          row.append($("<td>").text(employee.salary));
          $("#employeeRows").append(row);
        }

        $("#averageCards").empty();
        for (const department of departments) {
          let totalSalary = 0;
          let employeeCount = 0;

          for (const employee of employees) {
            if (employee.department === department.name) {
              totalSalary = totalSalary + employee.salary;
              employeeCount++;
            }
          }

          let average = "No employees";
          if (employeeCount > 0) {
            average = "Rs. " + (totalSalary / employeeCount).toFixed(2);
          }

          const card = $("<div>").addClass("card");
          card.append($("<strong>").text(department.name));
          card.append($("<p>").text(average));
          $("#averageCards").append(card);
        }

        $("#dashboard").show();
      })
      .fail(function () {
        $("#status").addClass("error");
        $("#status").text(
          "Could not load the dashboard data. Please try again.",
        );
      })
      .always(function () {
        $("#loading").hide();
      });
  });
});
