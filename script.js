document.getElementById("btnCorrigir").addEventListener("click", function(){

    const questoes = document.querySelectorAll(".questao");
    let pontos = 0;

    questoes.forEach(function(questao){

        const campo = questao.querySelector("input, textarea");
        const respostaCorreta = normalizar(campo.getAttribute("data-resposta"));
        const respostaAluno = normalizar(campo.value);

        questao.classList.remove("correta", "errada");

        if(respostaAluno === respostaCorreta){
            questao.classList.add("correta");
            pontos++;
        } else {
            questao.classList.add("errada");
        }

    });

    document.getElementById("resultado").innerText =
        "Você acertou " + pontos + " de " + questoes.length + " questões.";

});

function normalizar(texto){
    return texto
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/[\n\r]/g, "");
}