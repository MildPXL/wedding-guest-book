
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const messagesContainer = document.querySelector("#guestbook .mt-10");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent form from refreshing the page

    // Get values from form
    const name = form.querySelector("input[type='text']").value.trim();
    const relationship = form.querySelector("select").value;
    const message = form.querySelector("textarea").value.trim();

    if (!name || !message || !relationship) {
      alert("Please fill in all fields!");
      return;
    }

    // Create a new message card
    const newMessage = document.createElement("div");
    newMessage.classList.add("bg-white", "shadow", "rounded-lg", "p-4");

    // Insert the name + relationship
    const nameEl = document.createElement("p");
    nameEl.classList.add("font-semibold", "text-pink-600");
    nameEl.textContent = `${name} (${relationship})`;

    // Insert the message
    const messageEl = document.createElement("p");
    messageEl.classList.add("text-gray-700");
    messageEl.textContent = `“${message}”`;

    // Append name and message to card
    newMessage.appendChild(nameEl);
    newMessage.appendChild(messageEl);

    // Add the new card to the messages container
    messagesContainer.appendChild(newMessage);

    // Clear form fields
    form.reset();
  });
});

