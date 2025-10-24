$(document).ready(function() {
  console.log("jQuery is ready!");

  $("#changeText").click(function() {
    $("#demo-text")
      .text("Text has been changed using jQuery!")
      .css({
        color: "#007bff",
        "font-weight": "bold",
        "font-size": "18px"
      });
  });

  $("#hide").click(() => $("#text").hide(400));
  $("#show").click(() => $("#text").show(400));
  $("#toggle").click(() => $("#text").toggle(400));

  $("#fadeOut").click(() => $("#fadeImg").fadeOut(600));
  $("#fadeIn").click(() => $("#fadeImg").fadeIn(600));
  $("#fadeToggle").click(() => $("#fadeImg").fadeToggle(600));

  $("#slideBtn").click(() => $(".panel").slideToggle(500));

  $("#addItem").click(() => $("#myList").append("<li>New Item</li>"));
  $("#removeItem").click(() => $("#myList li:last").remove());

  $("#changeSrc").click(() =>
    $("#changeImg").attr("src", "smile.jpg")
  );

  $("#changeHref").click(() =>
    $("#myLink").attr("href", "https://www.bing.com").text("Visit Bing")
  );

  $("#nameInput, #emailInput").on("keyup", function() {
    let name = $("#nameInput").val();
    let email = $("#emailInput").val();
    $("#output").text(`Name: ${name}, Email: ${email}`);
  });


  $("#animateBtn").click(() => {
    $("#animateBox").animate(
      { left: "200px", height: "150px", width: "150px" },
      1000
    );
  });

  $("#sequenceBtn").click(() => {
    $("#animateBox")
      .animate({ left: "200px" }, 600)
      .animate({ top: "100px" }, 600)
      .animate({ width: "60px", height: "60px" }, 600)
      .animate({ left: "0", top: "0", width: "100px", height: "100px" }, 600);
  });

  $("#comboBtn").click(() => {
    $("#animateBox").animate(
      { left: "150px", opacity: 0.5, width: "200px", height: "200px" },
      1000
    );
  });

  $(".thumb").click(function() {
    let newSrc = $(this).attr("src");
    $("#mainImage").fadeOut(300, function() {
      $(this).attr("src", newSrc).fadeIn(300);
    });
  });
});


