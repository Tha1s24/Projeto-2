document.getElementById('form-cadastro').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const data_nascimento = document.getElementById('data_nascimento').value;

    fetch('/enviar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nome, cpf, data_nascimento })
        })
        .then(res => res.json())
        .then(data => {
            alert(data.mensagem);
            if (data.sucesso) {
                document.getElementById('form-cadastro').reset();
            }
        })
        .catch(err => {
            alert('Erro ao enviar os dados');
            console.error(err);
        });
});