function calculer() {
        let h1 = Number(document.getElementById("h1").value);
        let m1 = Number(document.getElementById("m1").value);
        let s1 = Number(document.getElementById("s1").value);

        let h2 = Number(document.getElementById("h2").value);
        let m2 = Number(document.getElementById("m2").value);
        let s2 = Number(document.getElementById("s2").value);

        let h3 = Number(document.getElementById("h3").value);
        let m3 = Number(document.getElementById("m3").value);
        let s3 = Number(document.getElementById("s3").value);
        let totalSecondes =
            (h1 * 3600 + m1 * 60 + s1) +
            (h2 * 3600 + m2 * 60 + s2) +
            (h3 * 3600 + m3 * 60 + s3);
        let jours = Math.floor(totalSecondes / 86400);
        totalSecondes %= 86400;

        let heures = Math.floor(totalSecondes / 3600);
        totalSecondes %= 3600;

        let minutes = Math.floor(totalSecondes / 60);
        let secondes = totalSecondes % 60;
        document.getElementById("j").value = jours;
        document.getElementById("h").value = heures;
        document.getElementById("m").value = minutes;
        document.getElementById("s").value = secondes;
    }
    function effacer() {
        let inputs = document.querySelectorAll("input");
        inputs.forEach(input => input.value = "");
    }