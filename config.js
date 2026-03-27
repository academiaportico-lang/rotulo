// Objeto com as configurações de cada empresa
const configEmpresa = {
    portico: {
        nome: "PÓRTICO FITNESS EQUIPMENT",
        cnpj_ie: "CNPJ: 52.408.408/0001-09 | IE: 382.131.028.110",
        logo: "logoportico.jpg",
        endereco: "Rod. D. Pedro I, km 97 Sul - Mato Dentro, Itatiba - SP"
    },
    skj: {
        nome: "SKJ EQUIPAMENTOS",
        cnpj_ie: "CNPJ: 57.815.200/0001-10 | IE: 714.211.840.114",
        logo: "logoskj.png",
        endereco: "Rodovia Dom Pedro I - Sítio da Moenda, Itatiba - SP"
    }
};

// Variável global para armazenar qual empresa está ativa
let empresaAtiva = 'portico';

// Função que roda ao carregar a página para definir a empresa
window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const selecionada = params.get('empresa');

    if (selecionada && configEmpresa[selecionada]) {
        empresaAtiva = selecionada;
    }

    // Atualiza o formulário (topo da página)
    document.getElementById("logoEmpresaTopo").src = configEmpresa[empresaAtiva].logo;
    document.getElementById("nomeEmpresaTopo").innerText = configEmpresa[empresaAtiva].nome;
    document.getElementById("infoEmpresaTopo").innerText = configEmpresa[empresaAtiva].cnpj_ie;
    if(empresaAtiva === 'skj') {
        document.getElementById("enderecoEmpresaTopo").innerText = configEmpresa[empresaAtiva].endereco;
    }
};

async function buscarCEP(campoCep, prefixo) {
    const cepInput = document.querySelector(`input[name='${campoCep}']`);
    const cep = cepInput.value.replace(/\D/g, '');
    if (cep.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (data.erro) return;

        const suf = prefixo === 'trans' ? 'trans' : '';
        document.querySelector(`input[name='rua${suf}']`).value = data.logradouro || '';
        document.querySelector(`input[name='bairro${suf}']`).value = data.bairro || '';
        document.querySelector(`input[name='cidade${suf}']`).value = data.localidade || '';
        document.querySelector(`input[name='estado${suf}']`).value = data.uf || '';
    } catch (e) { console.error("Erro CEP"); }
}

function duplicar() {
    const qtd = parseInt(document.getElementById("qtd").value) || 1;
    const volumeInicial = parseInt(document.getElementById("volume").value) || 1;
    const area = document.getElementById("area");
    
    area.innerHTML = ""; 
    let htmlGerado = ""; 

    const d = {
        nome: document.querySelector("input[name='remetente']").value.toUpperCase(),
        cep: document.querySelector("input[name='cep']").value,
        rua: document.querySelector("input[name='rua']").value,
        num: document.querySelector("input[name='numero']").value,
        bairro: document.querySelector("input[name='bairro']").value,
        cid: document.querySelector("input[name='cidade']").value,
        est: document.querySelector("input[name='estado']").value,
        nf: document.querySelector("input[name='notafiscal']").value,
        se: document.querySelector("input[name='serie']").value,
        tn: document.querySelector("input[name='transportadora']").value.toUpperCase(),
        tr: document.querySelector("input[name='ruatrans']").value,
        tnum: document.querySelector("input[name='numerotrans']").value,
        tb: document.querySelector("input[name='bairrotrans']").value,
        tcid: document.querySelector("input[name='cidadetrans']").value,
        test: document.querySelector("input[name='estadotrans']").value,
        tcep: document.querySelector("input[name='ceptrans']").value
    };

    // Pega os dados da empresa ativa para a etiqueta
    const emp = configEmpresa[empresaAtiva];

    for (let i = 0; i < qtd; i++) {
        const volumeAtual = volumeInicial + i;
        htmlGerado += `
            <div class="etiqueta-print">
                <div class="eti-header">
                    <img src="${emp.logo}" class="eti-logo">
                    <div class="eti-remetente">
                        <strong>REMETENTE: ${emp.nome}</strong><br>
                        ${emp.endereco}<br>
                        Itatiba - SP | ${emp.cnpj_ie}
                    </div>
                    <div class="eti-volume">
                        <span>VOLUME</span>
                        <strong>${volumeAtual}</strong>
                    </div>
                </div>
                <div class="eti-body">
                    <div class="eti-section">
                        <span class="tag">DESTINATÁRIO</span>
                        <h3>${d.nome}</h3>
                        <p>${d.rua}, ${d.num} - ${d.bairro}</p>
                        <p>${d.cid} - ${d.est} | CEP: ${d.cep}</p>
                        <p><strong>NF: ${d.nf}</strong> | Série: ${d.se}</p>
                    </div>
                    <div class="eti-section transp-area">
                        <span class="tag">TRANSPORTADORA</span>
                        <p><strong>${d.tn}</strong></p>
                        <p>${d.tr}, ${d.tnum} - ${d.tb}</p>
                        <p>${d.tcid} - ${d.test} | CEP: ${d.tcep}</p>
                    </div>
                </div>
            </div>`;
    }

    area.innerHTML = htmlGerado;
    setTimeout(() => { window.print(); }, 500);
}