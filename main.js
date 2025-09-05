document.addEventListener('DOMContentLoaded', function(){
    const nameElement = document.querySelector('#name');
    const usarnameElement = document.querySelector('#usarname');
    const avatarElement = document.querySelector('#avatar');
    const resposElement = document.querySelector('#respos');
    const fallowersElement = document.querySelector('#fallowers');
    const fallowingElement = document.querySelector('#fallowing');
    const linkElement = document.querySelector('#link');

    fetch('https://api.github.com/users/zStrikerHD')
        .then(function(res){
            return res.json();
        })
        .then(function(json){
            nameElement.innerText = json.name;
            usarnameElement.innerText = json.login;
            avatarElement.src = json.avatar_url;
            resposElement.innerText = json.public_repos;
            fallowersElement.innerText = json.followers;
            fallowingElement.innerText = json.following;
            linkElement.href = json.html_url;
            linkElement.innerText = "Perfil no GitHub";
        }).catch(function(erro){
            console.log(erro)
        })
})