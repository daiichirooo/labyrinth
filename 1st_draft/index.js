const msg1 = document.querySelector(".msg-1");
const msg2 = document.querySelector(".msg-2");
const msg3 = document.querySelector(".msg-3");
const msg4 = document.querySelector(".msg-4");
const msg5 = document.querySelector(".msg-5");

console.log("msg1:", msg1);
console.log("msg2:", msg2);
console.log("msg3:", msg3);
console.log("msg4:", msg4);
console.log("msg5:", msg5);

const display_time = 3000;
const gap_time = 1500;
const after_msg2_time = 5000;
const after_msg2_gap = 2000;

function showMessage(el){
    el.classList.add("show");
}

function hideMessage(el){
    el.classList.remove("show")
    el.classList.add("hide")
}


setTimeout(() => {
    showMessage(msg1)

    setTimeout(() => {
        hideMessage(msg1)

        setTimeout(() => {
            showMessage(msg2)

            setTimeout(() => {
                hideMessage(msg2)

                setTimeout(() => {
                    showMessage(msg3)

                    setTimeout(() => {
                        hideMessage(msg3)

                        setTimeout(() => {
                            showMessage(msg4)

                            setTimeout(() => {
                                hideMessage(msg4)

                                setTimeout(() => {
                                    showMessage(msg5)

                                    setTimeout(() => {
                                        hideMessage(msg5)

                                        setTimeout(() => {
                                            window.location.href = "main.html";
                                        }, after_msg2_gap);

                                    }, after_msg2_time);

                                }, after_msg2_gap);

                            },after_msg2_time);
                            
                        }, after_msg2_gap);

                    }, after_msg2_time);
                    
                }, gap_time);

            }, display_time);
            
        }, gap_time);

    }, display_time);

}, 300);

