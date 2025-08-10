let membershipActivate = 0;
function canActivateMembership(points,membershipStatus, fullName){
    const isMarks=points>=100
    const isStatus= membershipStatus=== "silver"|| membershipStatus==="gold"
    const isName= fullName!== " "
    if(isMarks && isStatus && isName){
 const bonusPoints=points+10
 membershipActivate+=1
return "congratulations" + fullName +"Your" + " " + "membership" + " " + "is" + " " + "now" + " " +" "+ "active" + bonusPoints + "bonus points"
    }
else{
    return "activation failed"
}
}


console.log(canActivateMembership(120, "gold", "Alice"));
console.log(canActivateMembership(100, "silver", "Bob"));

console.log(canActivateMembership(99, "gold", "Charlie"));
console.log(canActivateMembership(150, "status", "Diana"));
console.log(canActivateMembership(150, "gold", " "));
