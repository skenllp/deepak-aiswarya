/* ============================================================
   Deepak & Aiswarya — single source of truth for editable content.
   Elements in index.html use:
     data-bind="key"        → sets text
     data-bind-lines="key"  → sets text, one line per array item
     data-href="key"        → sets href (map links)
   Change values here; no need to touch the HTML.
   ============================================================ */
(function () {
  'use strict';

  var weddingData = {
    groom: 'Deepak Sajeev',
    groomShort: 'Deepak',
    bride: 'E.S. Aiswarya',
    brideShort: 'Aiswarya',

    weddingDate: '26 December 2026',
    weddingDay: 'Saturday',
    weddingDateLong: 'Saturday, 26 December 2026',
    weddingDateShort: 'Sat, 26 Dec 2026',
    weddingDateMalayalam: '1202 Dhanu 11',
    dateNumeric: '26 \u2022 12 \u2022 2026',
    /* Countdown target — Saturday, 26 December 2026 11:30 AM IST */
    countdownTarget: '2026-12-26T11:30:00+05:30',

    muhurtham: '11:30 AM Onwards',

    /* Venues:
       Groom's primary event: Cosmos Club, Chalakudy
       Ceremony & Feast: Crescent Convention Centre, Chalakudy
       Thalikettu: Sree Krishna Temple, Guruvayoor
    */
    weddingVenue: 'Cosmos Club',
    weddingAddress: 'Chalakudy',
    weddingAddressLines: ['Cosmos Club', 'Chalakudy'],
    cosmosReceptionTime: '6:00 PM Onwards',

    receptionDate: '26 December 2026',
    receptionTime: '11:30 AM Onwards',
    receptionVenue: 'Crescent Convention Centre',
    receptionAddress: 'Chalakudy',
    receptionAddressLines: ['Crescent Convention Centre', 'Chalakudy'],

    thalikettuVenue: 'Sree Krishna Temple',
    thalikettuAddress: 'Guruvayoor',
    thalikettuAddressLines: ['Sree Krishna Temple', 'Guruvayoor'],

    groomFather: 'Sajeev M.P.',
    groomMother: 'Vimmy Sajeev',
    groomParents: 'Mr. Sajeev M.P. & Mrs. Vimmy Sajeev',
    groomAddress: 'Mundakathparambil House, Koratty, Srambikkal Road, Perumbi',
    groomAddressLines: ['Mundakathparambil House', 'Koratty, Srambikkal Road, Perumbi'],

    brideFather: 'Late Mr. Salgunan',
    brideMother: 'Mrs. Preeja Salgunan',
    brideParents: 'Mrs. Preeja Salgunan (W/o Late Mr. Salgunan)',
    brideAddress: 'Elavanaparambil House, Cheruvaloor, Chalakudy',
    brideAddressLines: ['Elavanaparambil House', 'Cheruvaloor, Chalakudy'],
    bridePhone: '9447529370',
    sharingHappiness: 'Aythihya E.S.',

    /* Google Maps links */
    weddingMap: 'https://maps.app.goo.gl/ERL18sbiLucvGiU36?g_st=aw',
    receptionMap: 'https://www.google.com/maps/search/?api=1&query=Crescent+Convention+Centre+Chalakudy',
    thalikettuMap: 'https://www.google.com/maps/search/?api=1&query=Sree+Krishna+Temple+Guruvayoor'
  };

  function mapsSearch(query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }
  weddingData.weddingMapUrl = weddingData.weddingMap ||
    mapsSearch(weddingData.weddingVenue + ', ' + weddingData.weddingAddress);
  weddingData.receptionMapUrl = weddingData.receptionMap ||
    mapsSearch(weddingData.receptionVenue + ', ' + weddingData.receptionAddress);
  weddingData.thalikettuMapUrl = weddingData.thalikettuMap ||
    mapsSearch(weddingData.thalikettuVenue + ', ' + weddingData.thalikettuAddress);

  window.weddingData = weddingData;

  function bind() {
    var i, el, key, val, n;
    var text = document.querySelectorAll('[data-bind]');
    for (i = 0; i < text.length; i++) {
      el = text[i]; val = weddingData[el.getAttribute('data-bind')];
      if (typeof val === 'string') el.textContent = val;
    }
    var lines = document.querySelectorAll('[data-bind-lines]');
    for (i = 0; i < lines.length; i++) {
      el = lines[i]; val = weddingData[el.getAttribute('data-bind-lines')];
      if (!val || !val.length) continue;
      el.textContent = '';
      for (n = 0; n < val.length; n++) {
        if (n) el.appendChild(document.createElement('br'));
        el.appendChild(document.createTextNode(val[n]));
      }
    }
    var links = document.querySelectorAll('[data-href]');
    for (i = 0; i < links.length; i++) {
      el = links[i]; val = weddingData[el.getAttribute('data-href')];
      if (val) el.setAttribute('href', val);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
