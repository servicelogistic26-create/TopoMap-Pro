let numero = 1;

window.onload = function () {
    ajouterLigne();
};

function ajouterLigne() {

    let tbody = document.querySelector("#tableCoord tbody");

    let tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${numero}</td>

        <td>
            <input type="text" placeholder="Point ${numero}">
        </td>

        <td>
            <input type="number" step="any" placeholder="Latitude">
        </td>

        <td>
            <input type="number" step="any" placeholder="Longitude">
        </td>

        <td>
            <button class="btn btn-danger btn-sm" onclick="supprimer(this)">X</button>
        </td>
    `;

    tbody.appendChild(tr);

    numero++;

}

function supprimer(btn){

    btn.parentElement.parentElement.remove();

}

function ouvrirCarte(){

    let lignes=document.querySelectorAll("#tableCoord tbody tr");

    let points=[];

    lignes.forEach(function(l){

        let c=l.querySelectorAll("input");

        if(c[1].value!="" && c[2].value!=""){

            points.push({

                nom:c[0].value,

                lat:parseFloat(c[1].value),

                lng:parseFloat(c[2].value)

            });

        }

    });

    if(points.length==0){

        alert("Veuillez saisir au moins un point.");

        return;

    }

    localStorage.setItem("points",JSON.stringify(points));

    window.location="map.html";

}