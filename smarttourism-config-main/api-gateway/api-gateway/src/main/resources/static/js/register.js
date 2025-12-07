document.getElementById("registerForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("/clients/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nom: name,
                email: email,
                password: password
            })
        });

        if (response.ok) {
            alert("Inscription réussie !");
            window.location.href = "/login.html";
        } else {
            alert("Erreur lors de l'inscription");
        }

    } catch (error) {
        console.error("Erreur:", error);
        alert("Impossible de contacter le serveur");
    }
});
