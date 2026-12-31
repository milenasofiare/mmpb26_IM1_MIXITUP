/*
01 – Restore Saved Colour Mode
---------------------------------------
*/

try {
    document.documentElement.dataset.theme =
        localStorage.getItem("mix-theme") || "dark";

} catch (error) {
    document.documentElement.dataset.theme = "dark";
}