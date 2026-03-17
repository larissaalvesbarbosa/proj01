let idade = Number(prompt("Digite sua idade:"));
let estudante = prompt(("É estudante? (sim ou não)"));

if (idade >= 60 || estudante == "sim") {
    alert("Tem direito a desconto!");
} else {
    alert("Não tem desonto.");
}