"use strict"
// initialisation d un tableau slide 38
const etudiants=["Etudiant1","Etudiant2","Etudiant3"];
// initialisation d un objet etudiant slide 39
const etudiant={nom:"John",prenom:"DOE",age:30};
// initialisation d un tableau d objets etudiant slide 40
const tableauobjet=[
{nom:"nom1",prenom:"prenom1",age:21},
{nom:"nom2",prenom:"prenom2",age:22},
{nom:"nom3",prenom:"prenom3",age:23},
]

//declaration des fonctions sans parametre slide 45

function f1(){
	//utilise une Boucle slide 45
	for(let i=0;i<3;i++){ 
		console.log(etudiants[i]);

	}
}
function f2(){
	console.log(etudiant);
}
function f3(){
		//utilise une Boucle slide 45
	for(let i=0;i<3;i++){
		console.log(tableauobjet[i].nom +"-"+tableauobjet[i].prenom +"-"+tableauobjet[i].age); // affichage d un tableau d objets etudiant slide 40

	}
}