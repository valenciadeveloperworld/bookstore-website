function showWelcomeMessage() {
    alert("Welcome to Book Haven! Enjoy discovering our books.");
}

// Book search functionality
const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let searchValue = searchInput.value.toLowerCase();
        let books = document.querySelectorAll(".book-card");

        books.forEach(function (book) {
            let bookText = book.textContent.toLowerCase();

            if (bookText.includes(searchValue)) {
                book.style.display = "block";
            } else {
                book.style.display = "none";
            }
        });
    });
}

// Contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;
        let formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";
        } else {
            formMessage.textContent = "Your message has been sent successfully!";
            formMessage.style.color = "green";
            contactForm.reset();
        }
    });
}