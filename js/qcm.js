const reponses = {
    q1:['Rabat'],
    q2:['1975'],
    q3:['python','Java'],
    q4:['ul','li','ol'],
    q5:['clavier','souris'],

}

function initialiser() {
  document.getElementById("qcm").reset();
}

function corriger() {
    const win = window.open("", "Corrigé", "width=600,height=600,scrollbars=yes");
    win.document.write("<h2>Corrigé du QCM</h2>");
    for (let q in reponses) {
        win.document.write("<p><b>Question " + q.substring(1) + " :</b><br>");
        const options = document.getElementsByName(q);
        for (let i = 0; i < options.length; i++) {
            const valeur = options[i].value;
            let estCorrecte = false;
            for (let j = 0; j < reponses[q].length; j++) {
                if (valeur === reponses[q][j]) {
                    estCorrecte = true;
                    break;
                }
            }
            if (estCorrecte) {
                win.document.write("<span style='color:green; text-decoration:underline;'>" + valeur + "</span><br>");
            } else {
                win.document.write(valeur + "<br>");
            }
        }
        win.document.write("</p>");
    }
    win.document.close();
}

function resultat() {
    const win = window.open("", "Résultat", "width=600,height=600,scrollbars=yes");

    const titre = win.document.createElement("h2");
    titre.textContent = "Résultat du QCM";
    win.document.body.appendChild(titre);

    for (let q in reponses) {
        const options = document.getElementsByName(q);
        let selected = [];

        for (let i = 0; i < options.length; i++) {
            if (options[i].checked) {
                selected.push(options[i].value);
            }
        }

        let correct = true;

        if (selected.length !== reponses[q].length) {
            correct = false;
        } else {
            for (let i = 0; i < selected.length; i++) {
                let trouve = false;
                for (let j = 0; j < reponses[q].length; j++) {
                    if (selected[i] === reponses[q][j]) {
                        trouve = true;
                        break;
                    }
                }
                if (!trouve) {
                    correct = false;
                    break;
                }
            }
        }

        const p = win.document.createElement("p");
        if (correct) {
            p.textContent = "La réponse de la question " + q.substring(1) + " est correcte ! ";
        } else {
            p.textContent = "La réponse de la question " + q.substring(1) + " est incorrecte !";
        }
        win.document.body.appendChild(p);
    }
}



