let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
        let action = ['ate', 'peed', 'crushed', 'broke'];
        let what = ['my homework', 'my phone', 'the car'];
        let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

        function onload() {
            let word1 = who[Math.floor(Math.random() * who.length)];
            let word2 = action[Math.floor(Math.random() * action.length)];
            let word3 = what[Math.floor(Math.random() * what.length)];
            let word4 = when[Math.floor(Math.random() * when.length)];

            let phrase = word1 + " " + word2 + " " + word3 + " " + word4;

            document.getElementById("excuse").textContent = phrase;
        }

        onload();