emailjs.init({
    publicKey: "rGXwemEe23C4KB8jQ",
});

const form = document.querySelector("form");

const formStatus = document.querySelector("#formStatus");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    emailjs.sendForm("service_95pokhs", "template_gs5qn1f", form).then(() => {
        form.reset();
        formStatus.className = "success";
        formStatus.textContent = "Сообщение успешно отправлено!";
    }).catch((error) => {
        console.log(error);
        formStatus.className = "error";
        formStatus.textContent = "Ошибка отправки сообщения!"
    });
});

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll("section").forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
});
