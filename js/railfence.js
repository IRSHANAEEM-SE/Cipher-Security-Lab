function railFenceEncrypt(message, rails) {

    message = message.toUpperCase().replace(/[^A-Z]/g, "");
    rails = Number(rails);

    if (!message) {
        throw new Error("Enter a message.");
    }

    if (!Number.isInteger(rails) || rails < 2 || rails > 20) {
        throw new Error("Enter rails between 2 and 20.");
    }

    let fence = Array.from(
        { length: rails },
        () => []
    );

    let row = 0;
    let direction = 1;

    for (let char of message) {

        fence[row].push(char);

        if (row === 0) direction = 1;
        else if (row === rails - 1) direction = -1;

        row += direction;
    }

    return fence.map(r => r.join("")).join("");
}


function railFenceDecrypt(ciphertext, rails) {

    ciphertext = ciphertext.toUpperCase().replace(/[^A-Z]/g, "");
    rails = Number(rails);

    if (!ciphertext) {
        throw new Error("Enter ciphertext.");
    }

    if (!Number.isInteger(rails) || rails < 2 || rails > 20) {
        throw new Error("Enter rails between 2 and 20.");
    }

    let pattern = [];
    let row = 0;
    let direction = 1;

    for (let i = 0; i < ciphertext.length; i++) {

        pattern.push(row);

        if (row === 0) direction = 1;
        else if (row === rails - 1) direction = -1;

        row += direction;
    }

    let counts = Array(rails).fill(0);

    pattern.forEach(r => counts[r]++);

    let fence = [];
    let position = 0;

    for (let count of counts) {

        fence.push(
            ciphertext.slice(position, position + count).split("")
        );

        position += count;
    }

    let indexes = Array(rails).fill(0);
    let result = "";

    for (let r of pattern) {

        result += fence[r][indexes[r]];
        indexes[r]++;
    }

    return result;
}

