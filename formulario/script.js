const script_do_google = 'https://script.google.com/macros/s/AKfycbz_bCIx_BjGNURaMMuOOAEhtFWQPUqoM5UFoaXglygToknztV9DcKE9WVHJoIZ897tvNA/exec';
const dados_do_formulario = document.forms['formulario-contato'];

dados_do_formulario.addEventListener('submit', e => {
    e.preventDefault(); // impede o recarregamento da página

    fetch(script_do_google, {
        method: 'POST',
        body: new FormData(dados_do_formulario)
    })
    .then(response => {
        if (response.ok) {
            alert('✅ Dados gravados corretamente!');
            dados_do_formulario.reset();
        } else {
            alert('⚠️ Erro ao enviar os dados. Tente novamente.');
        }
    })
    .catch(error => {
        console.error('❌ Erro no envio de dados:', error);
        alert('Erro no envio de dados. Verifique o console.');
    });
});
