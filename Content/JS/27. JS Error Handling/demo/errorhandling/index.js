// try {
//   console.log(a);
// } catch (e) {
//   console.error("Es ist ein Fehler passiert");
//   console.error("Im catch block");
//   console.log(e);
// } finally {
//   //closeConnection
// }
// console.log("End of code");
function a() {
  console.log("In function a");
  throw new Error("Meine Errormessage");
  console.log("Never reached");
}
try{

    a();
}catch(e){
    // some 
}
