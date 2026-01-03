function verifierEmail() {
            let email = document.getElementById("email").value;
            let message = document.getElementById("resultat");
            let regex = /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]+$/;

            if (regex.test(email)) {
                message.textContent = "Email valide ";
                message.style.color = "green";
            } else {
                message.textContent = "Email invalide ";
                message.style.color = "red";
            }
        }