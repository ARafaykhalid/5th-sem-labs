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
