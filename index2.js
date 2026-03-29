/*const navLinks = document.querySelectorAll("a");
navLinks.forEach(link => {
    link.addEventListener("click", 
        function(e){
            e.preventDefault();

            const targetId= this.getAttribute("href");
            const targetSection = document.querySelector(targetId);
            if (targetSection){
                targetSection.scrollIntoView({
                    behavior:"smooth" 
                });

                
            }


        }); 
    
    
});

const text = "A FullStack web Developer";

let index = 0;
function typeEffect(){
    if (index < text.length){
     document.querySelector(".typing-text").textContent +=text[index];
     index++;
     setTimeout(typeEffect, 50);
   
}
}
 
typeEffect()*/

const typingElements = document.querySelectorAll(".typing-text");
typingElements.forEach(e => {
const text = e.getAttribute("data-text");

let index = 0;
function type(){
    if (index < text.length){
        e.textContent += text[index];
        index++;
        setTimeout(type, 40);
    }
}
type();
});
document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".contact-form");
    const messageBox = document.querySelector("#form-message");

    // Helper functions
    function setError(input) {
        input.classList.add("error");
        input.classList.remove("success");
    }

    function setSuccess(input) {
        input.classList.remove("error");
        input.classList.add("success");
    }

    function showMessage(text, color) {
        messageBox.textContent = text;
        messageBox.style.color = color;
        messageBox.style.opacity = "1";

        setTimeout(() => {
            messageBox.style.opacity = "0";
        }, 2500);

        setTimeout(() => {
            messageBox.textContent = "";
        }, 3000);
    }

    // Live validation

    // Name
    form.name.addEventListener("input", () => {
        const value = form.name.value.trim();

        if (value.length < 3) {
            setError(form.name);
        } else {
            setSuccess(form.name);
        }
    });

    // Email
    form.email.addEventListener("input", () => {
        const email = form.email.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError(form.email);
        } else {
            setSuccess(form.email);
        }
    });

    // Message
    form.message.addEventListener("input", () => {
        const value = form.message.value.trim();

        if (value.length < 10) {
            setError(form.message);
        } else {
            setSuccess(form.message);
        }
    });

    // Submit validation
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 3) {
            setError(form.name);
            showMessage("Name must be at least 3 characters", "red");
            return;
        }

        if (!emailPattern.test(email)) {
            setError(form.email);
            showMessage("Enter a valid email address", "red");
            return;
        }

        if (message.length < 10) {
            setError(form.message);
            showMessage("Message must be at least 10 characters", "red");
            return;
        }

        showMessage("Message sent successfully!", "limegreen");

        form.reset();

        // remove success styles after reset
        document.querySelectorAll("input, textarea").forEach(input => {
            input.classList.remove("success");
        });
    });

});
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});
       






























