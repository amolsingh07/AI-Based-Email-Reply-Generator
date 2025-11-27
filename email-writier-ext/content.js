// console.log("Email Writer Extension - Content Script Loaded");

// function createAIButton(){
//     const button = document.createElement('div');
//     button.className = 'T-J J-J5-Ji aoO v7 T-I-atl L3';
//     button.style.marginRight =  '8px';
//     button.innerHTML = 'AI Reply';
//     button.setAttribute('role', 'button');
//     button.setAttribute('data-tooltip','Generate AI Reply');
//     return button;
// }

// function getEmailContent(){
//     const selectors = [
//         '.h7',
//         '.a3s.aiL',
//         '.gmail_quote',
//         '[role="presentation"]'
//     ];
//     for (const selector of selectors) {
//         const content = document.querySelector(selector);
//         if(content){
//             return content.innerText.trim();
//         }
//         return '';
//     }
// }

// function findComposeToolbar(){
//     const selectors = [
//         '.btC',
//         '.aDh',
//         '[role="toolbar"]',
//         '.gU.Up'
//     ];
//     for (const selector of selectors) {
//         const toolbar = document.querySelector(selector);
//         if(toolbar){
//             return toolbar;
//         }
//         return null;
//     }
// }

// function injectButton(){
//     const existingButton = document.querySelector('.ai-reply-button');
//     if(existingButton) existingButton.remove();

//     const toolbar = findComposeToolbar();
//     if(!toolbar){
//         console.log("Toolbar not found");
//         return;
//     }

//     console.log("Toolbar found, creating AI button");
//     const button = createAIButton();
//     button.classList.add('ai-reply-button');

//     button.addEventListener('click', async () => {
//         try {
//             button.innerHTML= 'Generating...';
//             button.disabled = true;

//             const emailContent = getEmailContent();
//             const response = await fetch('http://localhost:8080/api/email/generate', {
//                 method: 'POST',
//                 headers:{
//                     'Content-Type': 'application/json',
//                 },
//                 body:JSON.stringify({
//                     emailContent: emailContent,
//                     tone: "professional"
//                 })
//             });
//             if(!response.ok){
//                 throw new Error ('API Request Failed');
//             }
//             const generateReply = await response.text();
//             const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');
//             if(composeBox){
//                 composeBox.focus();
//                 document.execCommand('insertText', false, generateReply);
//             }else{
//                 console.error('Compose box was not found');
//             }
//         } catch (error) {
//             console.error(error);
//             alert('Failed to generate reply');
//         }finally{
//             button.innerHTML = 'AI Reply';
//             button.disabled = false;
//         }
//     });


//     toolbar.insertBefore(button,toolbar.firstChild);
// }

// const observer = new MutationObserver((mutations)=> {
//     for(const mutation of mutations){
//         const addedNodes = Array.from(mutation.addedNodes);
//         const hasComposeElements = addedNodes.some(node =>
//             node.nodeType === Node.ELEMENT_NODE && 
//             (node.matches('.aDh, .btc, [role="dialog"]')|| node.querySelector('.aDh, .btc, [role="dialog"]'))
//         );

//         if(hasComposeElements){
//             console.log("Compose Window Detected");
//             setTimeout(injectButton, 500);
//         }

//     }
// });

// observer.observe(document.body,{
//     childList: true,
//     subtree: true
// })




// console.log("Email Writer Extension - Content Script Loaded");

// /* -----------------------------------------------------------
//    CREATE AI BUTTON
// ------------------------------------------------------------ */
// function createAIButton() {
//     const button = document.createElement('div');
//     button.className = 'T-J J-J5-Ji aoO v7 T-I-atl L3';
//     button.style.marginRight = '8px';
//     button.innerHTML = 'AI Reply';
//     button.setAttribute('role', 'button');
//     button.setAttribute('data-tooltip', 'Generate AI Reply');
//     button.classList.add('ai-reply-button');
//     return button;
// }

// /* -----------------------------------------------------------
//    CREATE TONE SELECTOR
// ------------------------------------------------------------ */
// function createToneSelector() {
//     const select = document.createElement("select");
//     select.className = "tone-selector";
//     select.style.marginRight = "10px";
//     select.style.height = "32px";
//     select.style.borderRadius = "4px";

//     const tones = [
//         { value: "", label: "None" },
//         { value: "professional", label: "Professional" },
//         { value: "casual", label: "Casual" },
//         { value: "friendly", label: "Friendly" }
//     ];

//     tones.forEach(t => {
//         const option = document.createElement("option");
//         option.value = t.value;
//         option.textContent = t.label;
//         select.appendChild(option);
//     });

//     // Load saved tone
//     select.value = localStorage.getItem("emailTone") || "";

//     // Save tone when user changes it
//     select.addEventListener("change", () => {
//         localStorage.setItem("emailTone", select.value);
//         console.log("Tone saved:", select.value);
//     });

//     return select;
// }

// /* -----------------------------------------------------------
//    GET EMAIL CONTENT
// ------------------------------------------------------------ */
// function getEmailContent() {
//     const selectors = [
//         '.a3s.aiL',
//         '.gmail_quote',
//         '.h7',
//         '.ii.gt'
//     ];

//     for (const selector of selectors) {
//         const content = document.querySelector(selector);
//         if (content) return content.innerText.trim();
//     }

//     return '';
// }

// /* -----------------------------------------------------------
//    FIND TOOLBAR
// ------------------------------------------------------------ */
// function findComposeToolbar() {
//     const selectors = [
//         '.btC .G-atb',
//         '.aDh .G-atb',
//         '.gU.Up',
//         '[role="toolbar"]'
//     ];

//     for (const selector of selectors) {
//         const t = document.querySelector(selector);
//         if (t) return t;
//     }

//     return null;
// }

// /* -----------------------------------------------------------
//    INJECT BUTTON + DROPDOWN
// ------------------------------------------------------------ */
// function injectButton() {
//     // Remove old copies
//     document.querySelector('.ai-reply-button')?.remove();
//     document.querySelector('.tone-selector')?.remove();

//     const toolbar = findComposeToolbar();
//     if (!toolbar) {
//         setTimeout(injectButton, 800);
//         return;
//     }

//     console.log("Toolbar found → Injecting AI Tools");

//     const toneSelect = createToneSelector();
//     const aiButton = createAIButton();

//     // Insert dropdown + button
//     toolbar.insertBefore(toneSelect, toolbar.firstChild);
//     toolbar.insertBefore(aiButton, toolbar.firstChild);

//     /* -------------------------------------------------------
//        CLICK → Generate Email
//     -------------------------------------------------------- */
//     aiButton.addEventListener('click', async () => {
//         try {
//             aiButton.innerHTML = "Generating...";
//             aiButton.style.opacity = "0.6";

//             const emailContent = getEmailContent();
//             const selectedTone = localStorage.getItem("emailTone") || "professional";

//             const response = await fetch("http://localhost:8080/api/email/generate", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     emailContent: emailContent,
//                     tone: selectedTone
//                 })
//             });

//             const reply = await response.text();

//             const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');
//             composeBox.focus();
//             document.execCommand("insertText", false, reply);

//         } catch (error) {
//             console.error("AI Error:", error);
//             alert("Failed to generate reply.");
//         } finally {
//             aiButton.innerHTML = "AI Reply";
//             aiButton.style.opacity = "1";
//         }
//     });
// }

// /* -----------------------------------------------------------
//    WATCH FOR GMAIL COMPOSE WINDOW
// ------------------------------------------------------------ */
// const observer = new MutationObserver((mutations) => {
//     for (const m of mutations) {
//         for (const node of m.addedNodes) {
//             if (
//                 node.nodeType === 1 &&
//                 (node.matches('.aDh, .btC, [role="dialog"]') ||
//                 node.querySelector?.('.aDh, .btC, [role="dialog"]'))
//             ) {
//                 console.log("Compose Window Detected");
//                 setTimeout(injectButton, 1000);
//             }
//         }
//     }
// });

// observer.observe(document.body, {
//     childList: true,
//     subtree: true
// });
 


// console.log("Email Writer Extension Loaded");

// /* -----------------------------------------------------------
//    CREATE AI BUTTON
// ------------------------------------------------------------ */
// function createAIButton() {
//     const button = document.createElement("div");
//     button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-button";
//     button.innerHTML = "AI Reply";
//     button.style.marginRight = "8px";
//     button.style.cursor = "pointer";
//     button.setAttribute("role", "button");
//     return button;
// }

// /* -----------------------------------------------------------
//    CREATE POPUP TONE MENU
// ------------------------------------------------------------ */
// function showTonePopup(onSelect) {
//     const popup = document.createElement("div");
//     popup.style.position = "absolute";
//     popup.style.bottom = "45px";
//     popup.style.left = "20px";
//     popup.style.padding = "10px";
//     popup.style.background = "white";
//     popup.style.border = "1px solid #ccc";
//     popup.style.borderRadius = "6px";
//     popup.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
//     popup.style.zIndex = "99999";
//     popup.style.fontSize = "14px";

//     const tones = [
//         { value: "professional", label: "Professional" },
//         { value: "casual", label: "Casual" },
//         { value: "friendly", label: "Friendly" }
//     ];

//     tones.forEach(t => {
//         const item = document.createElement("div");
//         item.innerHTML = t.label;
//         item.style.padding = "6px 10px";
//         item.style.cursor = "pointer";
//         item.onmouseover = () => item.style.background = "#f0f0f0";
//         item.onmouseout = () => item.style.background = "white";

//         item.onclick = () => {
//             document.body.removeChild(popup);
//             onSelect(t.value);
//         };

//         popup.appendChild(item);
//     });

//     document.body.appendChild(popup);
// }

// /* -----------------------------------------------------------
//    GET EMAIL CONTENT
// ------------------------------------------------------------ */
// function getEmailContent() {
//     const selectors = [".a3s.aiL", ".gmail_quote", ".h7", ".ii.gt"];

//     for (const selector of selectors) {
//         const el = document.querySelector(selector);
//         if (el) return el.innerText.trim();
//     }
//     return "";
// }

// /* -----------------------------------------------------------
//    FIND COMPOSE TOOLBAR (stronger selectors)
// ------------------------------------------------------------ */
// function findToolbar() {
//     return (
//         document.querySelector(".btC .G-atb") ||
//         document.querySelector(".aDh .G-atb") ||
//         document.querySelector(".gU.Up") ||
//         document.querySelector('[aria-label="Formatting options"]') ||
//         null
//     );
// }

// /* -----------------------------------------------------------
//    INJECT BUTTON (RESPONSIVE VERSION)
// ------------------------------------------------------------ */
// function injectButton() {
//     const toolbar = findToolbar();
//     if (!toolbar) {
//         setTimeout(injectButton, 400);
//         return;
//     }

//     if (!document.querySelector(".ai-reply-button")) {
//         const btn = createAIButton();
//         toolbar.insertBefore(btn, toolbar.firstChild);

//         btn.addEventListener("click", () => {
//             showTonePopup(async (tone) => {
//                 btn.innerHTML = "Generating...";
//                 btn.style.opacity = "0.6";

//                 const email = getEmailContent();

//                 const res = await fetch("http://localhost:8080/api/email/generate", {
//                     method: "POST",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify({ emailContent: email, tone })
//                 });

//                 const reply = await res.text();

//                 const box = document.querySelector('[role="textbox"][g_editable="true"]');
//                 box.focus();
//                 document.execCommand("insertText", false, reply);

//                 btn.innerHTML = "AI Reply";
//                 btn.style.opacity = "1";
//             });
//         });

//         console.log("AI Reply Button Injected!");
//     }
// }

// /* -----------------------------------------------------------
//    WATCH COMPOSE WINDOW OPEN
// ------------------------------------------------------------ */
// new MutationObserver(() => {
//     if (document.querySelector(".aoP") || document.querySelector("[role='dialog']")) {
//         injectButton();
//     }
// }).observe(document.body, { childList: true, subtree: true });



console.log("Email Writer Extension Loaded");

/* -----------------------------------------------------------
   WORD COUNT HELPER
------------------------------------------------------------ */
function countWords(text) {
    if (!text) return 0;
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
}

/* -----------------------------------------------------------
   GLOBAL – store last generated reply for accuracy score
------------------------------------------------------------ */
let lastGeneratedReply = "";

/* -----------------------------------------------------------
   CREATE AI BUTTON
------------------------------------------------------------ */
function createAIButton() {
    const button = document.createElement("div");

    button.className = "T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-button";

    button.textContent = "AI Reply";
    button.setAttribute("role", "button");
    button.tabIndex = 0;
    button.style.userSelect = "none";
    button.style.marginRight = "8px";

    return button;
}

/* -----------------------------------------------------------
   SHOW TONE + EMOJI OPTIONS POPUP
------------------------------------------------------------ */
function showTonePopup(onSelect) {
    const popup = document.createElement("div");
    popup.style.position = "absolute";
    popup.style.bottom = "45px";
    popup.style.left = "20px";
    popup.style.padding = "12px";
    popup.style.background = "white";
    popup.style.border = "1px solid #ccc";
    popup.style.borderRadius = "6px";
    popup.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
    popup.style.zIndex = "99999";
    popup.style.fontSize = "14px";
    popup.style.width = "180px";

    const tones = ["Professional", "Casual", "Friendly"];

    const header = document.createElement("div");
    header.innerHTML = "<b>Select Tone:</b>";
    header.style.marginBottom = "6px";
    popup.appendChild(header);

    tones.forEach(label => {
        const item = document.createElement("div");
        item.textContent = label;
        item.style.padding = "6px 10px";
        item.style.cursor = "pointer";

        item.onmouseover = () => (item.style.background = "#f0f0f0");
        item.onmouseout = () => (item.style.background = "white");

        item.onclick = () => {
            popup.remove();

            // Now show emoji option
            showEmojiPopup(label.toLowerCase(), onSelect);
        };

        popup.appendChild(item);
    });

    document.body.appendChild(popup);
}

/* -----------------------------------------------------------
   POPUP FOR: Include Emojis?
------------------------------------------------------------ */
function showEmojiPopup(selectedTone, onSelect) {
    const popup = document.createElement("div");
    popup.style.position = "absolute";
    popup.style.bottom = "45px";
    popup.style.left = "20px";
    popup.style.padding = "12px";
    popup.style.background = "white";
    popup.style.border = "1px solid #ccc";
    popup.style.borderRadius = "6px";
    popup.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
    popup.style.zIndex = "99999";
    popup.style.fontSize = "14px";
    popup.style.width = "180px";

    const title = document.createElement("div");
    title.innerHTML = `<b>Include Emojis?</b>`;
    title.style.marginBottom = "6px";
    popup.appendChild(title);

    const options = [
        { label: "Yes 😊", value: true },
        { label: "No", value: false }
    ];

    options.forEach(opt => {
        const item = document.createElement("div");
        item.textContent = opt.label;
        item.style.padding = "6px 10px";
        item.style.cursor = "pointer";

        item.onmouseover = () => (item.style.background = "#f0f0f0");
        item.onmouseout = () => (item.style.background = "white");

        item.onclick = () => {
            popup.remove();
            onSelect(selectedTone, opt.value);
        };

        popup.appendChild(item);
    });

    document.body.appendChild(popup);
}

/* -----------------------------------------------------------
   GET EMAIL CONTENT
------------------------------------------------------------ */
function getEmailContent() {
    const selectors = [".a3s.aiL", ".gmail_quote", ".h7", ".ii.gt"];
    for (const selector of selectors) {
        const el = document.querySelector(selector);
        if (el) return el.innerText.trim();
    }
    return "";
}

/* -----------------------------------------------------------
   FIND TOOLBAR
------------------------------------------------------------ */
function findToolbar() {
    return (
        document.querySelector(".btC .G-atb") ||
        document.querySelector(".aDh .G-atb") ||
        document.querySelector(".gU.Up") ||
        document.querySelector('[aria-label=\"Formatting options\"]') ||
        null
    );
}

/* -----------------------------------------------------------
   INJECT BUTTON NEXT TO SEND
------------------------------------------------------------ */
function injectButton() {
    const toolbar = findToolbar();
    if (!toolbar) {
        setTimeout(injectButton, 400);
        return;
    }

    if (document.querySelector(".ai-reply-button")) return;

    const btn = createAIButton();

    const sendBtn = toolbar.querySelector('div[role="button"][data-tooltip^="Send"]');

    if (sendBtn) {
        sendBtn.insertAdjacentElement("beforebegin", btn);
    } else {
        toolbar.insertBefore(btn, toolbar.firstChild);
    }

    btn.addEventListener("click", () => {
        showTonePopup(async (tone, includeEmojis) => {
            btn.textContent = "Generating...";
            btn.style.opacity = "0.6";

            const email = getEmailContent();

            try {
                const res = await fetch("http://localhost:8080/api/email/generate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        emailContent: email,
                        tone,
                        includeEmojis,
                        previousReply: lastGeneratedReply     // for accuracy calculation
                    })
                });

                const replyText = await res.text();

                // Count words
                const wordCount = countWords(replyText);

                // Accuracy % (computed on backend)
                let accuracy = 0;
                try {
                    const accRes = await fetch("http://localhost:8080/api/email/accuracy", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            previousReply: lastGeneratedReply,
                            newReply: replyText
                        })
                    });
                    accuracy = await accRes.text();
                } catch (err) {
                    accuracy = "N/A";
                }

                // Store new reply for next comparison
                lastGeneratedReply = replyText;

                // Show info
                alert(
                    `AI Reply Generated\n` +
                    `Word count: ${wordCount}\n` +
                    `Accuracy vs previous: ${accuracy}%`
                );

                // Insert into Gmail compose area
                const box = document.querySelector('[role="textbox"][g_editable="true"]');
                if (box) {
                    box.focus();
                    document.execCommand("insertText", false, replyText);
                }

            } catch (e) {
                console.error("Generation error:", e);
                alert("Failed to generate AI reply.");
            } finally {
                btn.textContent = "AI Reply";
                btn.style.opacity = "1";
            }
        });
    });

    console.log("AI Reply Button Injected Successfully!");
}

/* -----------------------------------------------------------
   WATCH FOR COMPOSE WINDOW
------------------------------------------------------------ */
new MutationObserver(() => {
    if (document.querySelector(".aoP") || document.querySelector("[role='dialog']")) {
        injectButton();
    }
}).observe(document.body, { childList: true, subtree: true });
