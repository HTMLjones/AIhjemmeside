function mistralChat(prompt, apiKey) {
    return fetch("https://api.mistral.ai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + apiKey,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "ministral-8b-2410",
            messages: [
                {role: "system", content: "You are a concise assistant."},
                {role: "user", content: prompt}
            ],
            temperature: 0.7,
            max_tokens: 512
        })
    })
        .then(res => res.json())
        .then(data => data.choices[0].message.content);
}

const button = document.querySelector("button");
const select = document.querySelector("#dropdown");
const result = document.querySelector("#result");

button.addEventListener("click", async function () {

    const apiKey = document.querySelector("#apiKey").value.trim();

    if (!apiKey) {
        alert("Indsæt venligst din API key i input feltet!");
    }

    const selectedValue = select.value;
    if (!selectedValue) {
        alert("Vælg en muskelgruppe fra listen!");
    }

    const prompt = `Lav 5 tilfældige træningsøvelser fra kategorien ${selectedValue}. øvelserne skal være for bodybuilding og skal inkludere øvelse + antal gentagelser. Hvis "kropsvægt" bliver valgt, ikke inkluder vægt, kun kropsvægt. Svar på engelsk`;

    const reply = await mistralChat(prompt, apiKey);

    result.innerText = reply;
});
