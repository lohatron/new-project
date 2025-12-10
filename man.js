let urlApi = "https://67665085410f84999657549a.mockapi.io/tasks";

let inputFile = document.querySelector("#file");
let inputBtn = document.querySelector("#btn");
let inputName = document.querySelector("#name");
let inputEmail = document.querySelector("#email");

let base64Image = "";

inputFile.addEventListener("change", (e) => {
    let file = e.target.files[0];
    let reader = new FileReader();

    reader.onload = () => {
        base64Image = reader.result; 
        console.log("Base64:", base64Image);
    };

    reader.readAsDataURL(file);
});

inputBtn.addEventListener("click", async () => {

    let newObj = {
        name: inputName.value,
        email: inputEmail.value,
        avatar: base64Image,
        isOnline: Math.random() > 0.5 ? true : false
    };

    try {
        let res = await fetch(urlApi, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newObj)
        });

        let data = await res.json();
        console.log("Saved:", data);

    } catch (error) {
        console.log(error);
    }

});
