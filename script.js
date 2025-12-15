document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const text = btn.innerText.trim();

            navigator.clipboard.writeText(text).then(() => {
                btn.classList.add("copied");
                setTimeout(() => btn.classList.remove("copied"), 1200);
            });
        });
    });
});