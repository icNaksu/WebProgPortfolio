document.addEventListener("DOMContentLoaded", () => {
    const switchInput = document.getElementById("themeSwitch");
    const themeText = document.getElementById("themeText");

    switchInput.addEventListener("change", () => {
        document.body.classList.toggle("dark");

 
    });
});
