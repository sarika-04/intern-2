const form = document.getElementById("feedbackForm");
const output = document.getElementById("output");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const feedback = document.getElementById("feedback").value;
  const rating = document.getElementById("rating").value;

  output.style.display = "block";
  output.innerHTML = `
    <strong>Thank you, ${name}!</strong><br>
    Rating: ${rating}<br>
    Feedback: "${feedback}"
  `;

  form.reset();
});
