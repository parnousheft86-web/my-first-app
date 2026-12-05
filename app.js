
const button = document.getElementById("mainButton");

const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Your app is working!";
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
        try {
            await navigator.serviceWorker.register("./sw.js");
            console.log("Service Worker registered successfully!");
        } catch (error) {
            console.error("Service Worker registration failed:", error);
        }
    });
}
