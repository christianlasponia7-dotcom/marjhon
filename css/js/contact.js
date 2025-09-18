// Form validation and submission simulation
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("⚠️ Please fill in all fields.");
  } else {
    alert(`✅ Thank you, ${name}! Your message has been sent.`);
    form.reset();
  }
});
