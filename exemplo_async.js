const axios = require("axios");

const headers = {
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
}

async function getToken() {
    return await axios
        .post("https://servidor-exercicios-js.vercel.app/token", { username: "barbaratieko" }, headers)
        .then((response) => response.data.accessToken)
}

async function getExercicio(token) {
    // Adicionando token no headers
    headers.headers["Authorization"] = `Bearer ${token}`
            
    axios
        .get("https://servidor-exercicios-js.vercel.app/exercicio", headers_com_token)
        .then((response) => console.log(response))
}

async function main() {
    let token = await getToken();
    let exercicios = await getExercicio(token);
    console.log(exercicios);

}

main();