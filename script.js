function getDetail() {
    const userDetail = document.querySelector('#userName').value.trim()
    if (userDetail === "") {
        alert('please enter user id')
        return
    }

    fetch(`https://api.github.com/users/${userDetail}`)

        .then((response) => {
            return response.json()
        })
        .then((data) => {

            if (data.message === "Not Found") {
                document.querySelector('.canvas').innerHTML = '<p>user not found</p>'
                return
            }

            if (data.message?.includes("rate limit")) {
                alert("wait for 1 hour, you have reached your limits for a while")
                return
            }

            if(data.name===null){
                data.name='Name not found'
            }


            document.querySelector('.canvas').innerHTML = ` 
                <div class="pic">
                    <img src="${data.avatar_url}" alt="${data.name}">
                </div>
                <div class="details">
                    <h2>${data.name}</h2>
                    <p>Followers: ${data.followers}</p>
                     <p>Projects on github: ${data.public_repos}</p>
                </div> `
        })
        .catch((error) => {
            console.log(error)
        })
}


document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault()
    getDetail()

})