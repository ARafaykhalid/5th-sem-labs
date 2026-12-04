$(function () {
  let currentRequest;

  function loadEmployees() {
    if (currentRequest) {
      currentRequest.abort();
    }

    const search = $("#search").val().trim().toLowerCase();
    const department = $("#department").val();
    $("#loading").show();
    $("#status").text("").removeClass("error");

    currentRequest = $.getJSON("employees.json")
      .done(function (employees) {
        const matches = employees.filter(function (employee) {
          const matchesName = employee.name.toLowerCase().includes(search);
          const matchesDepartment =
            department === "" || employee.department === department;
          return matchesName && matchesDepartment;
        });

        $("#employeeRows").empty();
        for (const employee of matches) {
          const row = $("<tr>");
          row.append($("<td>").text(employee.id));
          row.append($("<td>").text(employee.name));
          row.append($("<td>").text(employee.department));
          row.append($("<td>").text(employee.salary));
          $("#employeeRows").append(row);
        }

        if (matches.length === 0) {
          $("#status").text("No results found.");
        }
      })
      .fail(function (request, reason) {
        if (reason !== "abort") {
          $("#employeeRows").empty();
          $("#status").addClass("error");
          $("#status").text("Could not load employees. Please try again.");
        }
      })
      .always(function (data, reason) {
        if (reason !== "abort") {
          $("#loading").hide();
        }
      });
  }

  $("#search").on("keyup", loadEmployees);
  $("#department").on("change", loadEmployees);
  loadEmployees();
});
