let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

let string = "";

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        let btnText = e.target.innerHTML.toLowerCase(); // for ac/del handling

        if (btnText === '=') {
            try {
               string = String(eval(string));

            } catch {
                string = "Error";
            }
            input.value = string;
        } else if (btnText === 'ac') {
            string = "";
            input.value = string;
        } else if (btnText === 'del') {
            string = string.slice(0, -1);
            input.value = string;
        } else {
            string += e.target.innerHTML;
            input.value = string;
        }
    });
});
