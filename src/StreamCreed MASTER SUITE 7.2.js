// ==UserScript==
// @name         StreamCreed MASTER SUITE 7.2
// @namespace    http://tampermonkey.net/
// @version      7.2
// @description  Suite definitiva para StreamCreed SERIES (Episodios + Series)
// @author       Tu Asistente AI
// @match        *://cms.streamcreed.com/*/admin/import_episodes.php*
// @match        *://cms.streamcreed.com/*/admin/add_series.php*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // --- FUNCIÓN PARA IMPORTACIÓN DE EPISODIOS ---
    function suiteEpisodios() {
        if (!window.location.href.includes('import_episodes.php')) return;

        // VOD Location a VideoClub
        let loc = document.querySelector('select[name="movie_location"]');
        if (loc && loc.value !== "5") {
            loc.value = "5";
            loc.dispatchEvent(new Event('change', { bubbles: true }));
        }

        // Selección automática de todos los archivos al aparecer
        let epSelect = document.getElementById('movies_select');
        if (epSelect && epSelect.options.length > 0 && !epSelect.dataset.done) {
            for (let i = 0; i < epSelect.options.length; i++) {
                epSelect.options[i].selected = true;
            }
            epSelect.dispatchEvent(new Event('change', { bubbles: true }));
            epSelect.dataset.done = "true"; // Evita bucles
        }

        // Radios Yes/No (Nombres reales detectados)
        const mappings = ['movie_symlink', 'import_imdb_details', 'import_imdb_title'];
        mappings.forEach(name => {
            let radio = document.querySelector(`input[name="${name}"][value="1"]`);
            if (radio && !radio.checked) {
                radio.click();
                radio.checked = true;
                radio.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });

        // Servidor VideoClub y Formato MKV
        document.querySelectorAll('option').forEach(opt => {
            if (["VideoClub", "mkv"].some(d => opt.text.includes(d) || opt.value === d)) {
                if (!opt.selected) {
                    opt.selected = true;
                    opt.parentElement.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
        });
    }

    // --- FUNCIÓN PARA AÑADIR SERIES (Paso 1) ---
    function suiteSeries() {
        if (!window.location.href.includes('add_series.php')) return;
        if (document.getElementById('helper-suite')) return;

        let container = document.createElement('div');
        container.id = 'helper-suite';
        container.style = "background:#fff; padding:15px; border:2px solid #ed1c24; border-radius:10px; margin-bottom:20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);";
        container.innerHTML = `<h4 style="margin-top:0; color:#ed1c24;">🚀 Panel de Control Rápido</h4>`;

        // Botonera de plataformas
        let btnBox = document.createElement('div');
        const plataformas = ["Netflix", "Prime Video", "Disney Plus", "HBO Max", "Apple Tv", "Movistar Plus+", "SkyShowtime", "Atresplayer", "Filmin", "Crunchyroll"];
        
        plataformas.forEach(p => {
            let btn = document.createElement('button');
            btn.innerText = p;
            btn.style = "margin:3px; padding:6px 12px; cursor:pointer; background:#f8f9fa; border:1px solid #ddd; border-radius:5px; font-weight:bold;";
            btn.onclick = (e) => {
                e.preventDefault();
                let catSelect = document.querySelector('select[name="category_id"]');
                if (catSelect) {
                    for (let i = 0; i < catSelect.options.length; i++) {
                        if (catSelect.options[i].text.toLowerCase().includes(p.toLowerCase())) {
                            catSelect.selectedIndex = i;
                            catSelect.dispatchEvent(new Event('change', { bubbles: true }));
                            break;
                        }
                    }
                }
            };
            btnBox.appendChild(btn);
        });

        container.appendChild(btnBox);
        document.querySelector('form').prepend(container);
    }

    // Ejecución continua suave
    setInterval(() => {
        suiteEpisodios();
        suiteSeries();
    }, 1000);

})();