"use strict";

(() => {
    // Un único offset para anclas y foco, incluso si la navegación ocupa varias filas.
    function initHeaderOffset() {
        const header = document.querySelector(".header");
        if (!header) return;
        const updateHeight = () => {
            document.documentElement.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
        };
        updateHeight();
        if ("ResizeObserver" in window) {
            new ResizeObserver(updateHeight).observe(header);
        } else {
            window.addEventListener("resize", updateHeight);
        }
    }

    // Una entrada breve cuando la franja se ve por primera vez, sin bucles.
    function initTechnologyMotion() {
        const strip = document.querySelector(".tools-list");
        if (!strip || !("IntersectionObserver" in window)) return;
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                strip.classList.add("is-visible");
                observer.disconnect();
            }
        }, { threshold: 0.2 });
        observer.observe(strip);
    }

    function initContactForm() {
        // Revisión local únicamente: sin solicitudes, almacenamiento ni datos en consola.
        const form = document.getElementById("contact-form");
        if (!form) return;

        const fieldset = document.getElementById("contact-fields");
        const button = document.getElementById("review-button");
        const status = document.getElementById("form-status");
        const fields = [...form.querySelectorAll("input, textarea")];
        let isReviewing = false;
        let isReviewed = false;

        // Las restricciones proceden del HTML; trim también rechaza solo espacios.
        function validationMessage(field) {
            const value = field.value.trim();
            if (field.required && !value) {
                const requiredMessages = {
                    fullName: "Escribe tu nombre completo.",
                    email: "Escribe tu correo electrónico.",
                    message: "Cuéntanos qué te gustaría automatizar."
                };
                return requiredMessages[field.name];
            }
            if (field.type === "email" && field.validity.typeMismatch) {
                return "Escribe un correo válido, por ejemplo, nombre@ejemplo.com.";
            }
            if (value && field.minLength > 0 && value.length < field.minLength) {
                return `Escribe al menos ${field.minLength} caracteres, sin contar espacios al inicio o al final.`;
            }
            if (field.maxLength > 0 && field.value.length > field.maxLength) {
                return `Usa como máximo ${field.maxLength} caracteres.`;
            }
            return field.validity.valid ? "" : "Revisa el formato de este campo.";
        }

        function validateField(field) {
            const message = validationMessage(field);
            const error = document.getElementById(`${field.id}-error`);
            error.textContent = message;
            error.hidden = !message;
            if (message) field.setAttribute("aria-invalid", "true");
            else field.removeAttribute("aria-invalid");
            return !message;
        }

        // Una sola región de estado; los errores se asocian a sus campos.
        function setStatus(state, message) {
            status.dataset.state = state;
            status.textContent = message;
        }

        function clearReview() {
            isReviewed = false;
            button.removeAttribute("aria-disabled");
            button.textContent = "Revisar mensaje";
            setStatus("", "");
        }

        function handleSubmit(event) {
            event.preventDefault();
            if (isReviewing || isReviewed) return;
            isReviewing = true;
            button.setAttribute("aria-disabled", "true");

            try {
                const invalidFields = fields.filter(field => !validateField(field));
                if (invalidFields.length) {
                    setStatus("error", "No se pudo completar la revisión. Corrige los campos indicados; no se ha enviado ningún dato.");
                    invalidFields[0].focus();
                    return;
                }

                isReviewed = true;
                button.textContent = "Datos revisados";
                setStatus("success", "Tus datos son válidos. El envío aún no está disponible: tu mensaje no se ha enviado ni guardado. Puedes editarlo para volver a revisarlo.");
            } catch {
                isReviewed = false;
                setStatus("error", "No se pudo revisar el formulario. Inténtalo de nuevo o recarga la página. No se ha enviado ni guardado ningún dato.");
            } finally {
                isReviewing = false;
                if (!isReviewed) button.removeAttribute("aria-disabled");
            }
        }

        // El botón sigue enfocable tras la revisión; se bloquean activaciones repetidas.
        form.addEventListener("submit", handleSubmit);
        fields.forEach(field => {
            field.addEventListener("blur", () => validateField(field));
            const handleEdit = () => {
                clearReview();
                if (field.hasAttribute("aria-invalid")) validateField(field);
            };
            field.addEventListener("input", handleEdit);
            field.addEventListener("change", handleEdit);
        });
        form.addEventListener("reset", () => {
            clearReview();
            fields.forEach(field => {
                field.removeAttribute("aria-invalid");
                const error = document.getElementById(`${field.id}-error`);
                error.textContent = "";
                error.hidden = true;
            });
        });

        // Habilitar solo después de registrar el bloqueo del envío nativo.
        // Constraint Validation de HTML se conserva; JS presenta los mensajes.
        form.noValidate = true;
        fieldset.disabled = false;
    }

    initHeaderOffset();
    initContactForm();
    initTechnologyMotion();
})();
