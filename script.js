/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* Close menu after clicking a link */

const navigationLinks =
    document.querySelectorAll(".nav-links a");


navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =====================================================
   FAQ ACCORDION
===================================================== */

const faqQuestions =
    document.querySelectorAll(".faq-question");


faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const currentItem =
            question.parentElement;


        /* Close other FAQ items */

        document.querySelectorAll(".faq-item")
            .forEach(item => {

                if (item !== currentItem) {

                    item.classList.remove("active");

                    const answer =
                        item.querySelector(".faq-answer");

                    answer.style.maxHeight = null;

                }

            });


        /* Toggle current FAQ */

        currentItem.classList.toggle("active");


        const answer =
            currentItem.querySelector(".faq-answer");


        if (currentItem.classList.contains("active")) {

            answer.style.maxHeight =
                answer.scrollHeight + "px";

        } else {

            answer.style.maxHeight = null;

        }

    });

});


/* =====================================================
   FORM VALIDATION
===================================================== */

const enrollmentForm =
    document.getElementById("enrollmentForm");


enrollmentForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();


    const email =
        document.getElementById("email").value.trim();


    const phone =
        document.getElementById("phone").value.trim();


    const nameError =
        document.getElementById("nameError");


    const emailError =
        document.getElementById("emailError");


    const phoneError =
        document.getElementById("phoneError");


    /* Clear previous errors */

    nameError.textContent = "";

    emailError.textContent = "";

    phoneError.textContent = "";


    let isValid = true;


    /* Name validation */

    if (name.length < 3) {

        nameError.textContent =
            "Please enter your full name.";

        isValid = false;

    }


    /* Email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;

    }


    /* Phone validation */

    const phonePattern =
        /^[0-9]{10}$/;


    if (!phonePattern.test(phone)) {

        phoneError.textContent =
            "Please enter a valid 10-digit phone number.";

        isValid = false;

    }


    /* Successful submission */

    if (isValid) {

        alert(
            "🎉 Enrollment successful! " +
            "We will contact you soon."
        );

        enrollmentForm.reset();

    }

});


/* =====================================================
   BUTTON INTERACTION
===================================================== */

const buttons =
    document.querySelectorAll(".btn");


buttons.forEach(button => {

    button.addEventListener("click", () => {

        button.style.transform =
            "scale(0.97)";


        setTimeout(() => {

            button.style.transform = "";

        }, 150);

    });

});


/* =====================================================
   SCROLL / NAVIGATION INTERACTION
===================================================== */

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");


    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 5px 20px rgba(15, 23, 42, 0.08)";

    } else {

        navbar.style.boxShadow = "none";

    }

});