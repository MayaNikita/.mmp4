  window.addEventListener('DOMContentLoaded', async () => {
            const userPreferredLanguage = localStorage.getItem('language') || 'de';
            const langData = await fetchLanguageData(userPreferredLanguage);
            updateContent(langData);
            toggleArabicStylesheet(userPreferredLanguage);
        });

        function updateContent(langData) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.innerHTML = langData[key];
        });
        }
        function setLanguagePreference(lang) {
            localStorage.setItem('language', lang);
            location.reload();
        }
        async function fetchLanguageData(lang) {
            const response = await fetch(`languages/${lang}.json`);
            return response.json();
        }

        // Function to change language
        async function changeLanguage(lang) {
            await setLanguagePreference(lang);
            
            const langData = await fetchLanguageData(lang);
            updateContent(langData);
        }

        function openNav() {
        document.getElementById("myNav").style.width = "100%";
        }

        function closeNav() {
        document.getElementById("myNav").style.width = "0%";
        }