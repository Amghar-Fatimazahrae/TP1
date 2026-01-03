function trier() {
        let input = document.getElementById("liste").value;
        let tableau = input.split(",").map(Number);
        tableau.sort(function(a, b) {
            return a - b;
        });
        document.getElementById("resultat").textContent =
            "Liste triée : " + tableau.join(", ");
    }