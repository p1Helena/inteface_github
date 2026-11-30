// document.addEventListener('DOMContentLoaded', function() {
//     // Criação da requisição AJAX
//     const xhttp = new XMLHttpRequest();

//     // Seleção dos elementos HTML
//     const name = document.getElementById('name');
//     const username = document.getElementById('username');
//     const avatar = document.getElementById('avatar');
//     const repos = document.getElementById('repos');
//     const followers = document.getElementById('followers');
//     const following = document.getElementById('following');
//     const link = document.getElementById('link');

//     // Endereço da API do GitHub
//     const endpoint = 'https://api.github.com/users/p1Helena';

//     // Configuração da requisição
//     xhttp.open('GET', endpoint);

//     // Tratamento da resposta
//     xhttp.onload = function() {
//         if (xhttp.status === 200) {
//             const resposta = JSON.parse(xhttp.responseText);

//             avatar.src = resposta.avatar_url;
//             name.innerText = resposta.name;
//             username.innerText = resposta.login;
//             repos.innerText = resposta.public_repos;
//             followers.innerText = resposta.followers;
//             following.innerText = resposta.following;
//             link.href = resposta.html_url;
//         }
//     }

//     // Envio da requisição
//     xhttp.send();
// })


document.addEventListener('DOMContentLoaded', function() {

    // Seleção dos elementos HTML
    const nameElement = document.querySelector('#name');
    const usernameElement = document.querySelector('#username');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#link');

    // Fetch API - Requisição HTTP assíncrona
    // Endpoint - Endereço da API que vamos chamar
    fetch('https://api.github.com/users/p1Helena')

        // Recebe a resposta da requisição
        .then(function(res) {

            // Verifica se a requisição foi bem-sucedida
            if (!res.ok) {
                throw new Error(`Erro HTTP: ${res.status}`);
            }

            // Converte a resposta JSON em um objeto JavaScript
            return res.json();
        })

        // Recebe os dados retornados pela API
        .then(function(json) {

            // Insere os dados nos elementos HTML
            nameElement.innerText = json.name;
            usernameElement.innerText = json.login;
            avatarElement.src = json.avatar_url;
            reposElement.innerText = json.public_repos;
            followersElement.innerText = json.followers;
            followingElement.innerText = json.following;
            linkElement.href = json.html_url;
        })

        // Tratamento de erros
        .catch(function(erro) {
            console.error('Erro ao buscar os dados do GitHub:', erro);
        })
})