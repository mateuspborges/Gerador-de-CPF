import GeraCPF from './modules/GeraCPF.js'
import '../public/assets/css/style.css'

(function(){
    const btnGerar = document.querySelector('.btn-gerar')
    const gera = new GeraCPF()
    const cpfGerado = document.querySelector('.cpf-gerado')
    const gerar = ()=>{
        cpfGerado.innerHTML = gera.geraNovoCpf()
    }

    btnGerar.addEventListener('click', ()=>{
        gerar()
    })
})();