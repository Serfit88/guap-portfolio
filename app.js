const form = document.querySelector("#feedback");
const emailField = form.elements.email;
const status = document.querySelector("#form-status");
const recipient = document.querySelector("#email-link").getAttribute("href");

emailField.addEventListener("input", () => {
  emailField.setCustomValidity(
    emailField.value && !emailField.value.includes("@") ? "Укажите адрес электронной почты со знаком @." : ""
  );
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(form);
  const name = values.get("name").trim();
  const message = values.get("message").trim();

  if (!name || !message) {
    status.hidden = false;
    status.textContent = "Введите имя и сообщение.";
    return;
  }
  const subject = encodeURIComponent("Сообщение с сайта-визитки");
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${values.get("email")}\n\n${message}`);
  status.hidden = false;
  status.textContent = "Проверьте черновик и отправьте письмо из почтового приложения.";
  window.location.href = `${recipient}?subject=${subject}&body=${body}`;
});
