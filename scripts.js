
class Parquimetro {
    constructor() {
      
        this.tabelaPrecos = [
            { preco: 1.00, tempoMinutos: 30 },
            { preco: 1.75, tempoMinutos: 60 },
            { preco: 3.00, tempoMinutos: 120 },
        ];
        this.precoMinimo = 1.00;
    }

   
    calcularTransacao(valorInserido) {
       
        if (valorInserido < this.precoMinimo) {
            return {
                status: 'erro',
                mensagem: `Valor insuficiente. O valor mínimo é R$${this.precoMinimo.toFixed(2)}.`
            };
        }

        let tempoTotal = 0;
        let precoCorrespondente = 0;

        for (let i = this.tabelaPrecos.length - 1; i >= 0; i--) { 
            
            const regra = this.tabelaPrecos[i];
            
            if (valorInserido >= regra.preco) {
                precoCorrespondente = regra.preco;
                tempoTotal = regra.tempoMinutos;
                break; 
            }
        }

     
        if (tempoTotal === 0 && valorInserido >= this.precoMinimo) {
             const regraMinima = this.tabelaPrecos[0];
             precoCorrespondente = regraMinima.preco;
             tempoTotal = regraMinima.tempoMinutos;
        }

    
        const troco = valorInserido - precoCorrespondente;


        return {
            status: 'sucesso',
            precoPago: precoCorrespondente,
            tempo: tempoTotal,
            troco: troco
        };
    }

    formatarTempo(minutos) {
        const horas = Math.floor(minutos / 60);
        const mins = minutos % 60;
        let resultado = "";

        if (horas > 0) {
            resultado += `${horas} hora${horas > 1 ? 's' : ''}`;
        }
        if (mins > 0) {
            if (horas > 0) resultado += " e ";
            resultado += `${mins} minuto${mins > 1 ? 's' : ''}`;
        }
        return resultado;
    }
}


const parquimetro = new Parquimetro();

function simularEstacionamento() {
    const inputValor = document.getElementById('valorInserido');
    const displayResultado = document.getElementById('resultado');
    const valorInserido = parseFloat(inputValor.value);

    displayResultado.innerHTML = '';
    displayResultado.classList.remove('sucesso', 'erro');

    if (isNaN(valorInserido) || valorInserido < 0) {
        displayResultado.innerHTML = '<p>Por favor, insira um valor válido.</p>';
        displayResultado.classList.add('erro');
        return;
    }
    
    

    const resultadoTransacao = parquimetro.calcularTransacao(valorInserido);

    if (resultadoTransacao.status === 'erro') {
        displayResultado.innerHTML = `<p>${resultadoTransacao.mensagem}</p>`;
        displayResultado.classList.add('erro');
    } else {
  
        const trocoFormatado = resultadoTransacao.troco.toFixed(2);
        const precoFormatado = resultadoTransacao.precoPago.toFixed(2);
        const tempoFormatado = parquimetro.formatarTempo(resultadoTransacao.tempo);

        let html = `<h3>Ticket Emitido</h3>`;
        html += `<p>💰 Valor Inserido: <strong>R$${valorInserido.toFixed(2)}</strong></p>`;
        html += `<p>💳 Preço do Ticket: <strong>R$${precoFormatado}</strong></p>`;
        html += `<p>⏱️ Tempo de Permanência: <strong>${tempoFormatado}</strong></p>`;
        
        if (resultadoTransacao.troco > 0.00) {
            html += `<p class="troco-msg">💵 Troco Devolvido: <strong>R$${trocoFormatado}</strong></p>`;
        } else {
            html += `<p>💵 Não há troco a ser devolvido.</p>`;
        }

        displayResultado.innerHTML = html;
        displayResultado.classList.add('sucesso');
    }
}

