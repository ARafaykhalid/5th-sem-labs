$(function () {
  let total = 0;
  $(".add").on("click", function () {
    const name = $(this).data("name");
    const price = Number($(this).data("price"));
    $("#cart").append($("<li>").text(name + " - Rs. " + price));
    total += price;
    $("#total").text(total);
  });
  $("#clearCart").on("click", function () {
    $("#cart").empty();
    total = 0;
    $("#total").text(total);
  });
});
