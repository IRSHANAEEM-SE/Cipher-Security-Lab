// VERNAM ENCRYPTION
document.getElementById("vernamEncrypt").onclick = function () {

    let message = document.getElementById("vernamText").value;
    let key = document.getElementById("vernamKey").value;

    try {
        let result = vernamEncrypt(message, key);

        document.getElementById("vernamResult").innerText = result;
        document.getElementById("vernamStatus").innerText = "Encryption successful!";
    }
    catch (error) {
        document.getElementById("vernamStatus").innerText = error.message;
    }
};


// VERNAM DECRYPTION
document.getElementById("vernamDecrypt").onclick = function () {

    let message = document.getElementById("vernamText").value;
    let key = document.getElementById("vernamKey").value;

    try {
        let result = vernamDecrypt(message, key);

        document.getElementById("vernamResult").innerText = result;
        document.getElementById("vernamStatus").innerText = "Decryption successful!";
    }
    catch (error) {
        document.getElementById("vernamStatus").innerText = error.message;
    }
};


// RAIL FENCE ENCRYPTION
document.getElementById("railEncrypt").onclick = function () {

    let message = document.getElementById("railText").value;
    let rails = document.getElementById("railCount").value;

    try {
        let result = railFenceEncrypt(message, rails);

        document.getElementById("railResult").innerText = result;
        document.getElementById("railStatus").innerText = "Encryption successful!";
    }
    catch (error) {
        document.getElementById("railStatus").innerText = error.message;
    }
};


// RAIL FENCE DECRYPTION
document.getElementById("railDecrypt").onclick = function () {

    let message = document.getElementById("railText").value;
    let rails = document.getElementById("railCount").value;

    try {
        let result = railFenceDecrypt(message, rails);

        document.getElementById("railResult").innerText = result;
        document.getElementById("railStatus").innerText = "Decryption successful!";
    }
    catch (error) {
        document.getElementById("railStatus").innerText = error.message;
    }
};

