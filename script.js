document.getElementById('checkBtn').addEventListener('click', async () => {
    const input = document.getElementById('urlInput').value;
    const urls = input.split('\n').map(url => url.trim()).filter(url => url !== '');
    const results = document.getElementById('results');
    results.innerHTML = '';

    for (const url of urls) {
        const li = document.createElement('li');
        li.textContent = `Verificando ${url}...`;
        results.appendChild(li);

        try {
            const response = await fetch(url, { method: 'HEAD' });
            if (response.ok) {
                li.textContent = `${url} ✅ OK`;
                li.classList.add('valid');
            } else {
                li.textContent = `${url} ❌ Erro: ${response.status}`;
                li.classList.add('invalid');
            }
        } catch (error) {
            li.textContent = `${url} ❌ Não acessível`;
            li.classList.add('invalid');
        }
    }
});
