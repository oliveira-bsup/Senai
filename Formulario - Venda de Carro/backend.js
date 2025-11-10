/* O 'event' agora é recebido graças à mudança no HTML */
function finaliza(event) {
    // 1. Previne o comportamento padrão do formulário (recarregar a página)
    event.preventDefault();

    console.log("Iniciando validação...");
    let erros = []; // Vamos guardar as mensagens de erro aqui

    // --- SELEÇÃO DOS CAMPOS ---
    // Campos de texto e número
    const anuncio = document.getElementById('anuncio');
    const marca = document.getElementById('marca');
    const modelo = document.getElementById('modelo');
    const km = document.getElementById('kilometragem');
    const preco = document.getElementById('preco');
    const telefone = document.getElementById('telefone');
    const descricao = document.getElementById('descricao');
    const fotos = document.getElementById('fotos');

    // --- VALIDAÇÃO ---

    // 2. Validar campos de texto simples
    if (anuncio.value.trim() === "") {
        erros.push("O campo 'Anúncio' é obrigatório.");
    }
    if (marca.value.trim() === "") {
        erros.push("O campo 'Marca' é obrigatório.");
    }
    if (modelo.value.trim() === "") {
        erros.push("O campo 'Modelo' é obrigatório.");
    }
    if (descricao.value.trim().length < 20) {
        erros.push("A 'Descrição' deve ter pelo menos 20 caracteres.");
    }

    // 3. Validar campos numéricos
    if (km.value === "" || parseFloat(km.value) < 0) {
        erros.push("A 'Kilometragem' é obrigatória e deve ser um valor positivo.");
    }
    if (preco.value === "" || parseFloat(preco.value) <= 0) {
        erros.push("O 'Preço' é obrigatório e deve ser maior que zero.");
    }

    // 4. Validar telefone
    if (telefone.value.length < 11) {
        erros.push("O 'Contato' (telefone) deve ter pelo menos 11 dígitos (com DDD).");
    }

    // 5. Validar fotos
    if (fotos.files.length === 0) {
        erros.push("Você deve enviar pelo menos uma foto do veículo.");
    }

    // 6. Validar grupos de 'radio' (pelo menos um deve ser marcado)
    // Usamos querySelector para checar se algum 'name' foi marcado
    const cambioSelecionado = document.querySelector('input[name="cambio"]:checked');
    if (cambioSelecionado === null) {
        erros.push("Você deve selecionar o 'Tipo de Câmbio'.");
    }

    const carroceriaSelecionada = document.querySelector('input[name="carroceria"]:checked');
    if (carroceriaSelecionada === null) {
        erros.push("Você deve selecionar o tipo de 'Carroceria'.");
    }

    const motorSelecionado = document.querySelector('input[name="motor"]:checked');
    if (motorSelecionado === null) {
        erros.push("Você deve selecionar a 'Motorização'.");
    }

    const portasSelecionadas = document.querySelector('input[name="portas"]:checked');
    if (portasSelecionadas === null) {
        erros.push("Você deve selecionar o 'Número de Portas'.");
    }


    // --- PROCESSAMENTO ---

    // 7. Verificar se houveram erros
    if (erros.length > 0) {
        // Se houver erros, exibe-os em um alerta (um por linha)
        alert("Corrija os seguintes erros:\n\n" + erros.join("\n"));
        console.log("Validação falhou:", erros);
    } else {
        // 8. Se NÃO houver erros, coletar os dados
        console.log("Validação bem-sucedida!");

        // Criamos um objeto para guardar tudo
        const dadosFormulario = {
            tituloAnuncio: anuncio.value,
            marca: marca.value,
            modelo: modelo.value,
            kilometragem: parseFloat(km.value),
            preco: parseFloat(preco.value),
            contato: telefone.value,
            descricao: descricao.value,
            // (Não vamos enviar os dados da foto, apenas o nome e quantidade)
            fotos: {
                quantidade: fotos.files.length,
                nomes: Array.from(fotos.files).map(file => file.name)
            },
            // Dados dos 'radio' (pegamos o 'value' do que foi checado)
            cambio: cambioSelecionado.value,
            carroceria: carroceriaSelecionada.value,
            motor: motorSelecionado.value,
            portas: portasSelecionadas.value,

            // Dados dos 'checkboxes' (verificamos se está .checked)
            condicoes: {
                aceitaTroca: document.querySelector('input[name="aceita_troca"]').checked,
                revisado: document.querySelector('input[name="revisado_concessionaria"]').checked,
                semLeilao: document.querySelector('input[name="sem_leilao_sinistro"]').checked,
                manualChave: document.querySelector('input[name="manual_chave_reserva"]').checked
            },
            situacao: {
                ipvaPago: document.getElementById('ipva_pago').checked,
                unicoDono: document.getElementById('unico_dono').checked,
                laudoCautelar: document.getElementById('laudo_cautelar').checked
            },
            // Checkboxes com mesmo 'name'
            combustiveis: Array.from(document.querySelectorAll('input[name="combustivel"]:checked')).map(cb => cb.value),
            opcionais: {
                arCondicionado: document.getElementById('ar_condicionado').checked,
                airbag: document.getElementById('airbag').checked,
                direcao: document.getElementById('direcao_hidraulica').checked,
                vidrosEletricos: document.getElementById('vidros_eletricos').checked,
                travasEletricas: document.getElementById('travas_eletricas').checked,
                freiosABS: document.getElementById('freios_abs').checked,
                multimidia: document.getElementById('multimidia').checked,
                rodasLiga: document.getElementById('rodas_liga').checked
            }
        };

        // Exibe um alerta de sucesso e mostra o objeto no console
        alert("Anúncio enviado com sucesso!\n(Abra o console para ver os dados coletados)");
        console.log("Dados do Anúncio:", dadosFormulario);

        // Opcional: Limpar o formulário após o envio
        document.querySelector('form').reset();
    }
}