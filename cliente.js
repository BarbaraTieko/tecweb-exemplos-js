const axios = require("axios");

const headers = {
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
}

axios
    .post("https://servidor-exercicios-js.vercel.app/token", { username: "barbaratieko" }, headers)
    .then((response) => {
        const token = response.data.accessToken

        // Adicionando token no headers
        headers.headers["Authorization"] = `Bearer ${token}`

        axios
            .get("https://servidor-exercicios-js.vercel.app/exercicio", headers)
            .then((response) => console.log(response))

    })





