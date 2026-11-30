const preferences = { theme: "dark", compact: true };


localStorage.setItem("preferences", JSON.stringify(preferences));
const storedPreferences = localStorage.getItem("preferences");

if (storedPreferences) {
    const savedPreferences = JSON.parse(storedPreferences);
    console.log(savedPreferences.theme);
}
if (storedPreferences === null) {
    console.warn("Preferences are missing.");
}
if (storedPreferences == !1) {
    console.warn("malformed JSON detected.");
}
