let atletas = [
  { nome: "Jose Maria", notas: [10, 9.34, 8.42, 10, 7.88] },
  { nome: "Maria Jose", notas:  [8, 10, 10, 7, 9.33] },
  { nome: "Mase Joria", notas: [7, 10, 9.5, 9.5, 8] },
  { nome: "Joria mase", notas: [10, 10, 10, 9, 9.5] }
];
function calcularMedia(atletas){
  for(let i= 0;i< atletas.length;i++){
    let nome = nome[i].nome;
    let notas= atletas[i].notas.slice();
    
    notas.sort((a,b)=> a-b);
    let notasValidas = notas.slice(1,4);

    let soma= 0;
    notasValidas.forEach(n=> soma +=n);
    let media = soma / notasValidas.length;

    console.log(`atletas:${nome}`)
    console.log(`notas obtidas: ${atletas[i].notas.join}`)
    console.log(`media valida :${media}`);
    console.log("")
    
  }
}
calcularMedia(atletas);
