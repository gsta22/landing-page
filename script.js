function alternarMensagem(){
    let caixa = document.getElementById('caixa-secreta');
    if (caixa.style.display === 'block'){
        caixa.style.display = 'none';
    document.getElemntById('meu-botao').innerHTML = 'Mostrar a Ação do JavaScript';
    } else{
        caixa.style.display = 'block';
        document.getElementById('meu-botao').innerHTML = 'Esconder a mensagem'
    }
}