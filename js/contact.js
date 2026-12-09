/*
 * contact.js — the contact form.
 * Two ways it can send, chosen by the form's data-endpoint attribute in index.html:
 *   1. data-endpoint is a web address (e.g. a Formspree link): the message is sent
 *      from the page and the visitor sees a success message.
 *   2. data-endpoint is empty: the visitor's email app opens with the message
 *      already filled in (works anywhere, including when you open the file locally).
 */
(() => {
  const { $, toast } = window.Fieldnotes;

  const form = $("#contactForm");
  if (!form) return;

  const statusBox = $("#formStatus");
  const submitButton = $("#contactSubmit");
  const nameField = $("#contactName");
  const emailField = $("#contactEmail");
  const messageField = $("#contactMessage");
  const topicField = $("#contactTopic");
  const trapField = $("#contactWebsite");

  // Your email address comes from the "hello@..." link in index.html (id="directEmail")
  function getOwnerEmail() {
    return $("#directEmail")
      .getAttribute("href")
      .replace(/^mailto:/i, "");
  }

  function showStatus(message, kind) {
    statusBox.textContent = message;
    statusBox.className = "form-status" + (kind ? " " + kind : "");
  }

  function markInvalid(field, isInvalid) {
    field.setAttribute("aria-invalid", String(isInvalid));
  }

  // Returns the first problem found as { field, message }, or null when everything is fine
  function findProblem() {
    [nameField, emailField, messageField].forEach((f) => markInvalid(f, false));

    if (nameField.value.trim() === "") {
      return { field: nameField, message: "Please add your name." };
    }
    if (!emailField.checkValidity() || emailField.value.trim() === "") {
      return {
        field: emailField,
        message: "Please enter a valid email so I can reply.",
      };
    }
    if (messageField.value.trim().length < 10) {
      return {
        field: messageField,
        message:
          "Your message is a little short. A couple of sentences is plenty.",
      };
    }
    return null;
  }

  function openEmailApp(data) {
    const subject = "Fieldnotes: " + data.topic + " (from " + data.name + ")";
    const body = data.message + "\n\n— " + data.name + "\n" + data.email;
    const link = document.createElement("a");
    link.href =
      "mailto:" +
      getOwnerEmail() +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    document.body.appendChild(link);
    link.click();
    link.remove();
    showStatus(
      "Your email app should open with the message ready to send. If nothing happens, write to " +
        getOwnerEmail() +
        " directly.",
      "success",
    );
  }

  async function sendToEndpoint(endpoint, data) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Request failed: " + response.status);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const problem = findProblem();
    if (problem) {
      markInvalid(problem.field, true);
      showStatus(problem.message, "error");
      problem.field.focus();
      return;
    }

    // A real person never fills the hidden trap field. Pretend it worked and send nothing.
    if (trapField.value !== "") {
      showStatus("Thanks! Your message is on its way.", "success");
      form.reset();
      return;
    }

    const data = {
      name: nameField.value.trim(),
      email: emailField.value.trim(),
      topic: topicField.value,
      message: messageField.value.trim(),
    };

    // Read at send time so changing data-endpoint always takes effect
    const endpoint = (form.dataset.endpoint || "").trim();

    if (endpoint === "") {
      openEmailApp(data);
      return;
    }

    submitButton.disabled = true;
    showStatus("Sending…", "");
    try {
      await sendToEndpoint(endpoint, data);
      showStatus(
        "Thanks, " + data.name + "! Your message has been sent.",
        "success",
      );
      toast("MESSAGE SENT");
      form.reset();
    } catch (error) {
      showStatus(
        "Something went wrong and your message was not sent. Please email " +
          getOwnerEmail() +
          " instead.",
        "error",
      );
    } finally {
      submitButton.disabled = false;
    }
  });

  // Clear the red border as soon as the visitor starts fixing a field
  [nameField, emailField, messageField].forEach((field) =>
    field.addEventListener("input", () => markInvalid(field, false)),
  );
})();
