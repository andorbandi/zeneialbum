/*
* File: app.js
* Author: Szép Andor
* Copyright: 2026, Szép Andor
* Group: Szoft IN
* Date: 2026-05-06
* Github: https://github.com/andorbandi/
* Licenc: MIT
*/

import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

const albumok = [
  { eloado: 'Pink Floyd', cim: 'The Dark Side of the Moon', ev: 1973, mufaj: 'Progressive Rock', hossz: 43 },
  { eloado: 'Michael Jackson', cim: 'Thriller', ev: 1982, mufaj: 'Pop', hossz: 42 },
  { eloado: 'Miles Davis', cim: 'Kind of Blue', ev: 1959, mufaj: 'Jazz', hossz: 45 },
  { eloado: 'The Beatles', cim: 'Abbey Road', ev: 1969, mufaj: 'Rock', hossz: 47 },
  { eloado: 'Queen', cim: 'A Night at the Opera', ev: 1975, mufaj: 'Rock', hossz: 43 },
  { eloado: 'Adele', cim: '21', ev: 2011, mufaj: 'Pop', hossz: 48 },
  { eloado: 'Kendrick Lamar', cim: 'To Pimp a Butterfly', ev: 2015, mufaj: 'Hip Hop', hossz: 79 },
  { eloado: 'Led Zeppelin', cim: 'Led Zeppelin IV', ev: 1971, mufaj: 'Hard Rock', hossz: 42 }
];

const doc = {
    tbody: document.querySelector('#tbody'),
    resultDiv: document.querySelector('#result')
};

function render(elemek) {
    var rows = '';
    for(const elem of elemek) {
        var text = '';
        if(elem.hossz > 50) {
            text = 'Dupla Album';
        }
        var row = `
            <tr>
                <td>${elem.eloado}</td>
                <td>
                    ${elem.cim}
                    ${getDuplaAlbumText(elem)}
                </td>
                <td>${elem.ev}</td>
                <td>${elem.mufaj}</td>
                <td>${elem.hossz}</td>
            </tr>
        `
        rows += row;
    }
    doc.tbody.innerHTML = rows;
};

function getDuplaAlbumText(elem) {
    if(elem.hossz > 50) {
        return '<span class="badge text-bg-danger">Dupla Album</span>';
    }
    return '';
};

function renderCountedValue(elemek) {
    let count = 0;
    for(let elem of elemek) {
        if(elem.hossz > 50) {
            count++;
        }
    }
    let msg = 'Hossz összesen: '
    let osszesHossz = 0;
    for(let elem of elemek) {
        osszesHossz += elem.hossz;
    }
    doc.resultDiv.innerHTML = msg + osszesHossz;
};

render(albumok);
renderCountedValue(albumok);








