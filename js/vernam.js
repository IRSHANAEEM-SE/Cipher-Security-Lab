function vernamEncrypt(message, key) {

    message = message.toUpperCase().replace(/[^A-Z]/g, "");
    key = key.toUpperCase().replace(/[^A-Z]/g, "");

    if (message.length === 0) {
        throw new Error("Enter a message.");
    }

    if (message.length !== key.length) {
        throw new Error("Key length must match message length.");
    }

    let result = "";

    for (let i = 0; i < message.length; i++) {

        let p = message.charCodeAt(i) - 65;
        let k = key.charCodeAt(i) - 65;

        let c = (p + k) % 26;

        result += String.fromCharCode(c + 65);
    }

    return result;
}


function vernamDecrypt(ciphertext, key) {

    ciphertext = ciphertext.toUpperCase().replace(/[^A-Z]/g, "");
    key = key.toUpperCase().replace(/[^A-Z]/g, "");

    if (ciphertext.length === 0) {
        throw new Error("Enter ciphertext.");
    }

    if (ciphertext.length !== key.length) {
        throw new Error("Key length must match ciphertext length.");
    }

    let result = "";

    for (let i = 0; i < ciphertext.length; i++) {

        let c = ciphertext.charCodeAt(i) - 65;
        let k = key.charCodeAt(i) - 65;

        let p = (c - k + 26) % 26;

        result += String.fromCharCode(p + 65);
    }

    return result;
}

