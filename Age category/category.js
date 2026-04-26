let age = Number( prompt('Enter age for category check: '));

if(age >= 0 && age <= 12){
    console.log("Category: Child");
} else if(age >= 13 && age <= 19){
    console.log('Category: Teenager');
} else if(age >= 20 && age <= 64){
    console.log('Category: Adult');
} else if(age >= 65){
    console.log('Category: Senior');
} else{
    console.log('Invalid age entered');
}