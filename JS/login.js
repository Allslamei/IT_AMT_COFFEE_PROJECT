$(document).ready(function(){
  toastr.options = {
    "closeButton": true,
    "progressBar": true,
    "positionClass": "toast-top-right",
    "timeOut": "2000"
  };

  // Login button
  $("#loginBtn").click(function () {
    let email = $("#email").val().trim();
    let password = $("#password").val().trim();

    if (email && password) {
      toastr.info("Checking credentials...");
      setTimeout(() => {
        toastr.success("Login successful ✅");
        window.open("../index.html", "_blank");
      }, 1000);
    } else {
      toastr.error("Please enter email and password");
    }
  });

  // Open register modal
  $(".create-account").click(function(){
    $("#registerModal").fadeIn();
  });

  // Close modal or back to login
  $(".close, #backToLoginBtn").click(function(){
    $("#registerModal").fadeOut();
    $("#newName, #newEmail, #newPassword").val("");
  });

  // Fake register
  $("#registerBtn").click(function () {
    let name = $("#newName").val();
    let email = $("#newEmail").val();
    let password = $("#newPassword").val();

    if (name && email && password) {
      toastr.info("Creating your account...");
      setTimeout(() => {
        toastr.success("Account created successfully ✅");
        $("#registerModal").fadeOut();
        $("#newName, #newEmail, #newPassword").val("");
      }, 1000);
    } else {
      toastr.error("Please fill in all fields");
    }
  });

  $("#registerModal").hide();
});