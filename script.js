let listeMots = ['Cachalot','Pétunia','Serviette']
let score = 0
let motUtilisateur= prompt("Veullez tapez le mot:"+listeMots[0])
if(listeMots[0]===motUtilisateur){
    score++
    console.log("Bravo, un point de plus. Votre nouveau score est:  "+score)
}else{
    console.log("erreur de frappe " +score+  " point")
}
motUtilisateur= prompt("Veullez tapez le mot:"+listeMots[1])
if(listeMots[1]===motUtilisateur){
    score++
    console.log("Bravo, un point de plus. Votre nouveau score est:  "+score)
}else{
  console.log("erreur de frappe " +score+  " point")
}
motUtilisateur= prompt("Veullez tapez le mot:"+listeMots[2])
if(listeMots[2]===motUtilisateur){
    score++
    console.log("Bravo, un point de plus. Votre nouveau score est:  "+score)
}else{
  console.log("erreur de frappe " +score+  " point")
}