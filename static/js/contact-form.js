/*-------------------------
        Ajax Contact Form 
    ---------------------------*/

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    for (let cookie of document.cookie.split(";")) {
      cookie = cookie.trim();
      if (cookie.substring(0, name.length + 1) === name + "=") {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}
const csrftoken = getCookie("csrftoken");

$(function () {
  const form = $("#contact-form");
  const formMessages = $(".form-message");
  const btnText = $("#submit-btn .btn-text");
  const loader = $("#submit-btn .btn-loader");

  form.submit(function (e) {
    e.preventDefault();

    // Clear previous messages
    formMessages.removeClass("success error").html("");
    form.find(".is-invalid").removeClass("is-invalid");
    form.find(".invalid-feedback").html("");

    btnText.hide();
    loader.show();

    const formData = form.serialize();

    $.ajax({
      type: "POST",
      headers: { "X-CSRFToken": csrftoken },
      url: form.attr("action"),
      data: formData,
    })
      .done(function (response) {
        btnText.show();
        loader.hide();

          
        // ✅ Reset ReCaptcha
        if (typeof grecaptcha !== "undefined") {
            grecaptcha.reset();
        }


        // Clear any previous messages and states
        formMessages.removeClass("success error").html("").hide();
        form.find(".is-invalid, .is-valid").removeClass("is-invalid is-valid");
        form.find(".invalid-feedback").html("");

        if (response.status === "success") {
          // Add is-valid class to all fields
          form.find("input, textarea").each(function () {
            if ($(this).val().trim() !== "") {
              $(this).addClass("is-valid");
            }
          });

          formMessages.addClass("success").html(response.message).show();
          form[0].reset(); // Clear form
        } else if (response.status === "error") {
          if (response.errors) {
            for (const field in response.errors) {
              const input = form.find(`[name="${field}"]`);
              input.removeClass("is-valid").addClass("is-invalid");
              input
                .closest(".form-icon")
                .find(".invalid-feedback")
                .html(response.errors[field].join("<br>"));
            }
          }

          if (response.message) {
            formMessages.addClass("error").html(response.message).show();
          }
        }
      })

      .fail(function (xhr) {
        btnText.show();
        loader.hide();

        // ✅ Reset ReCaptcha
        if (typeof grecaptcha !== "undefined") {
            grecaptcha.reset();
        }

        formMessages.removeClass("success error").html("").hide();
        form.find(".is-invalid, .is-valid").removeClass("is-invalid is-valid");
        form.find(".invalid-feedback").html("");

        try {
          const jsonResponse = JSON.parse(xhr.responseText);

          if (jsonResponse.errors) {
            for (const field in jsonResponse.errors) {
              const input = form.find(`[name="${field}"]`);
              input.addClass("is-invalid");
              input
                .closest(".form-icon")
                .find(".invalid-feedback")
                .html(jsonResponse.errors[field].join("<br>"));
            }
          }

          if (jsonResponse.message) {
            formMessages.html(jsonResponse.message).show();
          }
        } catch (e) {
          formMessages.html("Oops! Something went wrong.").show();
        }
      });
  });
});
