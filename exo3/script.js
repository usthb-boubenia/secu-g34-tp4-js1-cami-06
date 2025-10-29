"use strict"
// initialisation des etudiants slide 40
const students=[
[1000,"john","DOE",14,5],
[2000,"BOB","CARLTON",7,1],
[3000,"RAYANE","SMITH",13,3],
];
//declaration d une fonction avec parametre de type float et return un booleen slide 45
function admis(note){
	return note>=10
}
//declaration d une fonction qui appelle une autre fnc
function deliberation(){
	for(let i=0;i<students.length;i++){
		const num=students[i][0];
		const note1=students[i][3];
		const note2=students[i][4];
		const moy=(note1+note2)/2+5;
		if(admis(moy))
			console.log(num +": ADMIS");
		else 
			console.log(num +": AJOURNE");

	}
}