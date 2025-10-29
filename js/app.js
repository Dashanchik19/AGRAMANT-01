(() => {
    "use strict";
    document.addEventListener("DOMContentLoaded", (() => {
        const faqItems = document.querySelectorAll(".faq__item");
        if (!faqItems.length) return;
        faqItems.forEach((item => {
            const btn = item.querySelector(".faq__question");
            const answer = item.querySelector(".faq__answer");
            if (!btn || !answer) return;
            btn.addEventListener("click", (() => {
                const isOpen = btn.classList.contains("active");
                faqItems.forEach((i => {
                    const ans = i.querySelector(".faq__answer");
                    const button = i.querySelector(".faq__question");
                    if (ans && button) {
                        ans.style.maxHeight = null;
                        button.classList.remove("active");
                    }
                }));
                if (!isOpen) {
                    btn.classList.add("active");
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            }));
        }));
    }));
    window["FLS"] = true;
})();