/* Lemara Eco Camp · booking widget (direct clients and partner agencies) */
(function () {
  'use strict';
  var API = window.LEMARA_API;
  var root = document.getElementById('lemara-booking');
  if (!root) return;
  var MODE = root.getAttribute('data-mode') || 'direct'; // direct | agent
  var LANG = (root.getAttribute('data-lang') || document.documentElement.lang || 'en').slice(0, 2);
  var TOKEN = MODE === 'agent' ? (sessionStorage.getItem('lemaraAgent') || '') : '';

  var S = {
    en: { loading: 'Loading availability…', step1: 'Your arrival date', guestsT: 'Guests', doubleBanda: 'Double banda', familyBanda: 'Family banda', inStay: 'included in the stay', perNight: 'per night', adultS: 'adult', adultsS: 'adults', arrival: 'Arrival', adults: 'Adults', children: 'Children (up to 15)', step2: 'What would you like?', perPerson: 'per person, 2 sharing', perFamily: 'for the family', nights: 'nights', nightsLbl: 'Nights', night: 'night', nightsOnly: 'Relax · rooms only', nightsOnlyTxt: 'Book your room with meals and decide on safaris and activities once you are at the camp.', board: 'Meals', BB: 'Bed & breakfast', HB: 'Half board', FB: 'Full board', step3: 'Rooms', free: 'available', taken: 'not available for these dates', beds: 'Beds', max: 'up to', guests: 'guests', step4: 'Transfer', qty: 'Quantity', transfer: 'Transfer', noTransfer: 'No transfer, we come by our own car', included: 'included', onRequest: 'price on request', step5: 'Your details', name: 'Full name', guestName: 'Guest name', email: 'Email', phone: 'Phone / WhatsApp', country: 'Country', message: 'Anything we should know?', summary: 'Your stay', total: 'Total', request: 'Send my booking request', sending: 'Sending… (this takes a few seconds)', received: 'Thank you! Your booking request has been received. We will confirm it within 24 hours.', ref: 'Reference', check: 'A copy is on its way to your inbox. Nothing to pay before we confirm.', pickDates: 'Choose your arrival date.', fullCal: 'Fully booked', someCal: 'Last rooms', allCal: 'Available', famOnly: 'Family Wild is for 2 adults and 2 children (up to 15). For other groups, choose Relax or another stay.', maxRooms: 'One room per adult at most. Add guests above to book more rooms.', offerFor: 'For arrivals', noStart: 'This stay does not fit from this date', moved: 'Your dates no longer fit this choice. Please pick another arrival date.', capErr: 'Choose rooms for all your guests.', terms: 'Payment and cancellation', include: 'Included', tbc: 'To be confirmed by us', prev: '‹', next: '›', agentNet: 'Partner net rates', gd: 'Full-day game drive (park fees included)' },
    fr: { loading: 'Chargement des disponibilités…', step1: 'Votre date d\'arrivée', guestsT: 'Personnes', doubleBanda: 'Banda double', familyBanda: 'Banda familiale', inStay: 'inclus dans le séjour', perNight: 'par nuit', adultS: 'adulte', adultsS: 'adultes', arrival: 'Arrivée', adults: 'Adultes', children: 'Enfants (jusqu\'à 15 ans)', step2: 'Que souhaitez-vous ?', perPerson: 'par personne, base 2', perFamily: 'pour la famille', nights: 'nuits', nightsLbl: 'Nuits', night: 'nuit', nightsOnly: 'Relax · chambres seules', nightsOnlyTxt: 'Réservez votre chambre avec les repas et choisissez safaris et activités une fois sur place.', board: 'Repas', BB: 'Nuit et petit-déjeuner', HB: 'Demi-pension', FB: 'Pension complète', step3: 'Chambres', free: 'disponible', taken: 'pas disponible à ces dates', beds: 'Lits', max: 'jusqu\'à', guests: 'personnes', step4: 'Transfert', qty: 'Quantité', transfer: 'Transfert', noTransfer: 'Pas de transfert, nous venons en voiture', included: 'inclus', onRequest: 'prix sur demande', step5: 'Vos coordonnées', name: 'Nom complet', guestName: 'Nom du client', email: 'E-mail', phone: 'Téléphone / WhatsApp', country: 'Pays', message: 'Quelque chose à nous dire ?', summary: 'Votre séjour', total: 'Total', request: 'Envoyer ma demande de réservation', sending: 'Envoi… (quelques secondes)', received: 'Merci ! Votre demande de réservation a bien été reçue. Nous la confirmons dans les 24 heures.', ref: 'Référence', check: 'Une copie arrive dans votre boîte mail. Rien à payer avant notre confirmation.', pickDates: 'Choisissez votre date d\'arrivée.', fullCal: 'Complet', someCal: 'Dernières chambres', allCal: 'Disponible', famOnly: 'Family Wild est prévu pour 2 adultes et 2 enfants (jusqu\'à 15 ans). Pour un autre groupe, choisissez Relax ou un autre séjour.', maxRooms: 'Une chambre par adulte au maximum. Ajoutez des personnes plus haut pour réserver plus de chambres.', offerFor: 'Arrivée du', noStart: 'Ce séjour ne rentre pas à partir de cette date', moved: 'Vos dates ne conviennent plus à ce choix. Choisissez une autre date d\'arrivée.', capErr: 'Choisissez des chambres pour toutes les personnes.', terms: 'Paiement et annulation', include: 'Inclus', tbc: 'À confirmer par nos soins', prev: '‹', next: '›', agentNet: 'Tarifs nets partenaires', gd: 'Safari en 4x4 à la journée (entrées du parc incluses)' },
    de: { loading: 'Verfügbarkeit wird geladen…', step1: 'Ihr Anreisedatum', guestsT: 'Gäste', doubleBanda: 'Doppel-Banda', familyBanda: 'Familien-Banda', inStay: 'im Aufenthalt inbegriffen', perNight: 'pro Nacht', adultS: 'Erw.', adultsS: 'Erw.', arrival: 'Anreise', adults: 'Erwachsene', children: 'Kinder (bis 15)', step2: 'Was möchten Sie?', perPerson: 'pro Person, bei 2 Personen', perFamily: 'für die Familie', nights: 'Nächte', nightsLbl: 'Nächte', night: 'Nacht', nightsOnly: 'Relax · nur Zimmer', nightsOnlyTxt: 'Buchen Sie Ihr Zimmer mit Mahlzeiten und entscheiden Sie vor Ort über Safaris und Aktivitäten.', board: 'Verpflegung', BB: 'Übernachtung mit Frühstück', HB: 'Halbpension', FB: 'Vollpension', step3: 'Zimmer', free: 'verfügbar', taken: 'an diesen Daten nicht verfügbar', beds: 'Betten', max: 'bis zu', guests: 'Gäste', step4: 'Transfer', qty: 'Anzahl', transfer: 'Transfer', noTransfer: 'Kein Transfer, wir kommen mit dem eigenen Auto', included: 'inklusive', onRequest: 'Preis auf Anfrage', step5: 'Ihre Angaben', name: 'Vollständiger Name', guestName: 'Name des Gastes', email: 'E-Mail', phone: 'Telefon / WhatsApp', country: 'Land', message: 'Möchten Sie uns etwas mitteilen?', summary: 'Ihr Aufenthalt', total: 'Gesamt', request: 'Buchungsanfrage senden', sending: 'Wird gesendet… (einige Sekunden)', received: 'Vielen Dank! Ihre Buchungsanfrage ist eingegangen. Wir bestätigen sie innerhalb von 24 Stunden.', ref: 'Referenz', check: 'Eine Kopie ist unterwegs in Ihr Postfach. Vor unserer Bestätigung ist nichts zu zahlen.', pickDates: 'Wählen Sie Ihr Anreisedatum.', fullCal: 'Ausgebucht', someCal: 'Letzte Zimmer', allCal: 'Verfügbar', famOnly: 'Family Wild ist für 2 Erwachsene und 2 Kinder (bis 15). Für andere Gruppen wählen Sie Relax oder einen anderen Aufenthalt.', maxRooms: 'Höchstens ein Zimmer pro Erwachsenem. Erhöhen Sie oben die Gästezahl für mehr Zimmer.', offerFor: 'Anreise', noStart: 'Dieser Aufenthalt passt ab diesem Datum nicht', moved: 'Ihre Daten passen nicht mehr zu dieser Auswahl. Bitte wählen Sie ein anderes Anreisedatum.', capErr: 'Wählen Sie Zimmer für alle Gäste.', terms: 'Zahlung und Stornierung', include: 'Inklusive', tbc: 'Wird von uns bestätigt', prev: '‹', next: '›', agentNet: 'Netto-Partnerpreise', gd: 'Ganztägige Pirschfahrt (Parkgebühren inklusive)' }
  };
  var L = S[LANG] || S.en;

  var cat = null, busy = {}, availFrom = null, availTo = null;
  var st = { arrival: '', adults: 2, children: 0, stay: '', nights: 2, board: 'FB', rooms: [], extras: {}, transfer: '', monthOffset: 0, c: {} };
  var quoteTimer = null, lastQuote = null;

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] === null || attrs[k] === undefined) return; if (k === 'class') e.className = attrs[k]; else if (k === 'html') e.innerHTML = attrs[k]; else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function money(n) { return 'US$ ' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(s, n) { var p = s.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2] + n); return ymd(d); }
  function fmt(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(LANG, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); }

  function api(action, data, method) {
    data = data || {}; data.a = action; if (TOKEN) data.token = TOKEN; data.lang = LANG;
    if (method === 'GET') {
      var q = Object.keys(data).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]); }).join('&');
      return fetch(API + '?' + q).then(function (r) { return r.json(); });
    }
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) }).then(function (r) { return r.json(); });
  }

  function nightsSel() { if (st.stay) { var s = cat.stays.filter(function (x) { return x.code === st.stay; })[0]; return s ? s.nights : 0; } return st.nights; }
  function roomFree(code) {
    if (!st.arrival) return true;
    var n = nightsSel(); for (var i = 0; i < n; i++) if ((busy[code] || []).indexOf(addDays(st.arrival, i)) >= 0) return false;
    return true;
  }
  function canStart(key, n) {
    var cap = cat.rooms.filter(function (r) { for (var i = 0; i < n; i++) if ((busy[r.code] || []).indexOf(addDays(key, i)) >= 0) return false; return true; })
      .reduce(function (a, r) { return a + r.max; }, 0);
    if (cap < st.adults + st.children) return false;
    var so = st.stay && cat.stays.filter(function (x) { return x.code === st.stay; })[0];
    return !(so && so.validFrom && (key < so.validFrom || key > so.validTo));
  }
  function isFamily() { var so = st.stay && cat && cat.stays.filter(function (x) { return x.code === st.stay; })[0]; return !!(so && so.pricing === 'per_family'); }
  function autoRooms() {
    if (st.rooms.length > st.adults) st.rooms = st.rooms.slice(0, st.adults);
    if (st.arrival && !canStart(st.arrival, nightsSel())) { st.arrival = ''; st.rooms = []; st.moved = true; return; }
    st.moved = false;
    var g = st.adults + st.children, free = cat.rooms.filter(function (r) { return roomFree(r.code); });
    // smallest fitting combination, preferring fewer rooms
    var best = null;
    var combos = [[]]; free.forEach(function (r) { combos = combos.concat(combos.map(function (c) { return c.concat([r]); })); });
    combos.forEach(function (c) {
      if (!c.length) return; var cap = c.reduce(function (a, r) { return a + r.max; }, 0);
      if (cap < g) return;
      if (!best || c.length < best.length || (c.length === best.length && cap < best.reduce(function (a, r) { return a + r.max; }, 0))) best = c;
    });
    st.rooms = best ? best.map(function (r) { return r.code; }) : [];
  }

  /* ------------------------------------------------------------ render */
  function render() {
    root.innerHTML = '';
    if (MODE === 'agent' && cat && cat.agent) root.appendChild(el('p', { class: 'lb-agent' }, [L.agentNet + ' · ', el('b', {}, [cat.agent.agency])]));
    root.appendChild(stepCalendar());
    root.appendChild(stepGuests());
    root.appendChild(stepWhat());
    if (st.arrival) {
      root.appendChild(stepRooms());
      root.appendChild(stepExtras());
      root.appendChild(stepContact());
    }
  }

  function section(n, title, body) { return el('section', { class: 'lb-step' }, [el('h3', {}, [el('span', { class: 'lb-n' }, [String(n)]), title])].concat(body)); }

  function stepGuests() {
    var fam = isFamily();
    function num(label, key, min, max) {
      var i = el('input', { type: 'number', min: min, max: max, value: st[key], disabled: fam ? 'disabled' : null, onchange: function () { st[key] = Math.max(min, Math.min(max, parseInt(this.value, 10) || min)); autoRooms(); render(); requote(); } });
      return el('label', {}, [label, i]);
    }
    return section(2, L.guestsT, [el('div', { class: 'lb-row' }, [num(L.adults, 'adults', 1, 8), num(L.children, 'children', 0, 6)]), fam ? el('p', { class: 'lb-hint' }, [L.famOnly]) : null]);
  }

  function chooseStay(code) {
    if (!code) { st.stay = ''; st.transfer = ''; }
    else { st.stay = code; st.board = 'FB'; st.extras = {}; if (st.transfer && ['T_NGE', 'T_KIS', 'T_DAR'].indexOf(st.transfer) < 0) st.transfer = ''; if (!st.transfer) st.transfer = 'T_NGE'; }
    autoRooms(); render(); requote();
  }
  function stepWhat() {
    var list = el('div', { class: 'lb-choices' });
    function stayCard(s) {
      var on = st.stay === s.code;
      list.appendChild(el('button', { type: 'button', class: 'lb-choice' + (s.validFrom ? ' lb-offer' : '') + (on ? ' on' : ''), onclick: function () { var wasFam = isFamily(); st.stay = s.code; st.board = 'FB'; if (s.pricing === 'per_family') { st.adults = 2; st.children = 2; } else if (wasFam) { st.adults = 2; st.children = 0; } st.extras = {}; if (st.transfer && st.transfer !== 'T_NGE' && st.transfer !== 'T_KIS' && st.transfer !== 'T_DAR') st.transfer = ''; if (!st.transfer) st.transfer = 'T_NGE'; autoRooms(); render(); requote(); } }, [
        s.validFrom ? el('span', { class: 'lb-badge' }, [L.offerFor + ' ' + new Date(s.validFrom + 'T12:00').toLocaleDateString(LANG, { day: 'numeric', month: 'short' }) + ' – ' + new Date(s.validTo + 'T12:00').toLocaleDateString(LANG, { day: 'numeric', month: 'short', year: 'numeric' })]) : null,
        el('span', { class: 'lb-ch-t' }, [s.name]),
        el('span', { class: 'lb-ch-m' }, [s.nights + ' ' + L.nights + ' · ' + money(s.price) + ' ' + (s.pricing === 'per_family' ? L.perFamily : L.perPerson)]),
        el('span', { class: 'lb-ch-i' }, [s.includes])
      ]));
    }
    var on = !st.stay;
    var nightsInput = el('input', { type: 'number', min: 1, max: 21, value: st.nights, onchange: function () { st.nights = Math.max(1, Math.min(21, parseInt(this.value, 10) || 1)); autoRooms(); render(); requote(); } });
    var boardSel = el('select', { onchange: function () { st.board = this.value; render(); requote(); } }, ['FB', 'HB', 'BB'].map(function (b) { var o = el('option', { value: b }, [L[b]]); if (st.board === b) o.selected = true; return o; }));
    list.appendChild(el('div', { class: 'lb-choice lb-relax' + (on ? ' on' : ''), onclick: function (e) { if (on || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return; if (isFamily()) { st.adults = 2; st.children = 0; } st.stay = ''; st.transfer = ''; autoRooms(); render(); requote(); } }, [
      el('span', { class: 'lb-ch-t' }, [L.nightsOnly]), el('span', { class: 'lb-ch-i' }, [L.nightsOnlyTxt]),
      on ? el('div', { class: 'lb-row' }, [el('label', {}, [L.nightsLbl, nightsInput]), el('label', {}, [L.board, boardSel])]) : null
    ]));
    cat.stays.forEach(stayCard);
    return section(3, L.step2, [list]);
  }

  function stepCalendar() {
    var wrap = el('div', { class: 'lb-cal' });
    var base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + st.monthOffset);
    var head = el('div', { class: 'lb-cal-h' }, [
      el('button', { type: 'button', onclick: function () { if (st.monthOffset > 0) { st.monthOffset--; ensureAvail(); render(); } } }, [L.prev]),
      el('b', {}, [base.toLocaleDateString(LANG, { month: 'long', year: 'numeric' })]),
      el('button', { type: 'button', onclick: function () { st.monthOffset++; ensureAvail(); render(); } }, [L.next])
    ]);
    wrap.appendChild(head);
    var grid = el('div', { class: 'lb-grid' });
    for (var w = 0; w < 7; w++) grid.appendChild(el('span', { class: 'lb-wd' }, [new Date(2024, 0, 1 + w).toLocaleDateString(LANG, { weekday: 'narrow' })]));
    var first = (base.getDay() + 6) % 7; for (var i = 0; i < first; i++) grid.appendChild(el('span'));
    var days = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate(), today = ymd(new Date());
    var n = nightsSel(), sel = st.arrival ? Array.apply(null, Array(n)).map(function (_, k) { return addDays(st.arrival, k); }) : [];
    for (var d = 1; d <= days; d++) {
      var key = ymd(new Date(base.getFullYear(), base.getMonth(), d));
      var free = cat.rooms.filter(function (r) { return (busy[r.code] || []).indexOf(key) < 0; }).length;
      var startOk = free > 0 && canStart(key, n);
      var known = availFrom && key >= availFrom && key < availTo;
      var cls = 'lb-day' + (key <= today ? ' past' : !known ? ' unk' : free === 0 ? ' full' : free < cat.rooms.length ? ' some' : ' all') + (key > today && free > 0 && !startOk ? ' nostart' : '') + (sel.indexOf(key) >= 0 ? ' sel' : '');
      grid.appendChild(el('button', { type: 'button', class: cls, 'data-d': key, title: free > 0 && !startOk ? L.noStart : null, disabled: key <= today || !startOk || !known ? 'disabled' : null, onclick: function () { st.arrival = this.getAttribute('data-d'); autoRooms(); render(); requote(); } }, [String(d)]));
    }
    wrap.appendChild(grid);
    wrap.appendChild(el('p', { class: 'lb-legend' }, [el('i', { class: 'all' }), L.allCal + '  ', el('i', { class: 'some' }), L.someCal + '  ', el('i', { class: 'full' }), L.fullCal]));
    if (!availFrom) wrap.appendChild(el('p', { class: 'lb-hint lb-loading' }, [L.loading]));
    else if (!st.arrival) wrap.appendChild(el('p', { class: st.moved ? 'lb-err' : 'lb-hint' }, [st.moved ? L.moved : L.pickDates]));
    if (st.arrival) wrap.appendChild(el('p', { class: 'lb-dates' }, [fmt(st.arrival) + ' → ' + fmt(addDays(st.arrival, n)) + ' · ' + n + ' ' + (n > 1 ? L.nights : L.night)]));
    return section(1, L.step1, [wrap]);
  }

  function roomPrice(r) {
    if (st.stay) return L.inStay;
    var rs = cat.rates.filter(function (x) { return x.group === r.group && x.board === st.board; }).sort(function (a, b) { return a.adults - b.adults; });
    if (!rs.length) return '';
    return rs.map(function (x) { return money(x.price) + ' (' + x.adults + ' ' + (x.adults > 1 ? L.adultsS : L.adultS) + ')'; }).join(' · ') + ' ' + L.perNight;
  }
  function stepRooms() {
    var list = el('div', { class: 'lb-rooms' });
    cat.rooms.forEach(function (r) {
      var free = roomFree(r.code), on = st.rooms.indexOf(r.code) >= 0, full = !on && st.rooms.length >= st.adults;
      list.appendChild(el('label', { class: 'lb-room' + (free ? '' : ' off') + (full && free ? ' maxed' : '') + (on ? ' on' : '') }, [
        el('input', { type: 'checkbox', disabled: free && !full ? null : 'disabled', checked: on ? 'checked' : null, onchange: function () { if (this.checked) st.rooms.push(r.code); else st.rooms = st.rooms.filter(function (c) { return c !== r.code; }); render(); requote(); } }),
        el('span', { class: 'lb-room-t' }, [el('b', {}, [(r.max >= 3 ? L.familyBanda : L.doubleBanda) + ' · ' + r.name]), el('br'), r.beds + ' · ' + L.max + ' ' + r.max + ' ' + L.guests + (free ? '' : ' · ' + L.taken)]),
        el('span', { class: 'lb-room-p' }, [roomPrice(r)])
      ]));
    });
    var cap = cat.rooms.filter(function (r) { return st.rooms.indexOf(r.code) >= 0; }).reduce(function (a, r) { return a + r.max; }, 0);
    var maxTxt = st.rooms.length >= st.adults && st.rooms.length < cat.rooms.length ? el('p', { class: 'lb-hint' }, [L.maxRooms]) : null;
    return section(4, L.step3, [list, maxTxt, cap < st.adults + st.children ? el('p', { class: 'lb-err' }, [L.capErr]) : null]);
  }

  function stepExtras() {
    var kids = [];
    if (false) {
      cat.extras.filter(function (x) { return x.group === 'activity'; }).forEach(function (x) {
        var price = x.price === 'formula' ? '' : x.price === null ? L.onRequest : money(x.price) + (x.unit === 'person' ? ' / pers.' : '');
        kids.push(el('label', { class: 'lb-x' }, [el('span', {}, [x.code === 'GAMEDRIVE' ? L.gd : x.name, el('small', {}, [price])]),
          el('input', { type: 'number', min: 0, max: x.unit === 'person' ? 20 : 7, value: st.extras[x.code] || 0, onchange: function () { st.extras[x.code] = parseInt(this.value, 10) || 0; requote(); } })]));
      });
    }
    var tSel = el('select', { onchange: function () { st.transfer = this.value; requote(); } }, [el('option', { value: '' }, [L.noTransfer])].concat(cat.extras.filter(function (x) { return x.group === 'transfer'; }).map(function (x) {
      var inc = st.stay && (x.code === 'T_NGE' || x.code === 'T_KIS');
      var o = el('option', { value: x.code }, [x.name + ' · ' + (inc ? L.included : x.price === null ? L.onRequest : money(x.price))]); if (st.transfer === x.code) o.selected = true; return o;
    })));
    kids.push(el('label', { class: 'lb-t' }, [L.transfer, tSel]));
    return section(5, L.step4, kids);
  }

  function stepContact() {
    var f = el('form', { class: 'lb-form', onsubmit: submit });
    function inp(name, label, type, req) { return el('label', {}, [label + (req ? ' *' : ''), el('input', { name: name, type: type || 'text', required: req ? 'required' : null, value: st.c[name] || '', oninput: function () { st.c[name] = this.value; } })]); }
    f.appendChild(el('div', { class: 'lb-row' }, MODE === 'agent' ? [inp('name', L.guestName, 'text', true), inp('phone', L.phone, 'tel', false)] : [inp('name', L.name, 'text', true), inp('email', L.email, 'email', true)]));
    if (MODE !== 'agent') f.appendChild(el('div', { class: 'lb-row' }, [inp('phone', L.phone, 'tel', true), inp('country', L.country)]));
    var ta = el('textarea', { name: 'message', rows: 3, oninput: function () { st.c.message = this.value; } }); ta.value = st.c.message || ''; f.appendChild(el('label', {}, [L.message, ta]));
    f.appendChild(el('input', { type: 'text', name: 'website', style: 'display:none', tabindex: '-1', autocomplete: 'off' }));
    f.appendChild(el('div', { id: 'lb-quote', class: 'lb-quote' }, [L.loading]));
    f.appendChild(el('button', { type: 'submit', class: 'lb-btn' }, [L.request]));
    f.appendChild(el('p', { class: 'lb-err', id: 'lb-err', hidden: 'hidden' }));
    setTimeout(requote, 0);
    return section(6, L.step5, [f]);
  }

  function payload() { return { arrival: st.arrival, nights: st.nights, adults: st.adults, children: st.children, rooms: st.rooms, stay: st.stay, board: st.board, extras: st.extras, transfer: st.transfer }; }

  function requote() {
    clearTimeout(quoteTimer);
    quoteTimer = setTimeout(function () {
      var box = document.getElementById('lb-quote'); if (!box || !st.arrival) return;
      api('quote', payload()).then(function (q) {
        lastQuote = q;
        if (!q.ok) { box.innerHTML = ''; box.appendChild(el('p', { class: 'lb-err' }, [q.error])); return; }
        box.innerHTML = '';
        box.appendChild(el('h4', {}, [L.summary]));
        box.appendChild(el('p', {}, [fmt(q.arrival) + ' → ' + fmt(q.departure) + ' · ' + q.nights + ' ' + (q.nights > 1 ? L.nights : L.night)]));
        var t = el('table');
        q.lines.forEach(function (l) { t.appendChild(el('tr', {}, [el('td', {}, [l.label, l.rate ? el('small', { class: 'lb-unit' }, [l.qty + ' × ' + money(l.rate)]) : null]), el('td', {}, [l.amount ? money(l.amount) : L.included])])); });
        t.appendChild(el('tr', { class: 'tot' }, [el('td', {}, [L.total]), el('td', {}, [money(q.total)])]));
        box.appendChild(t);
        if (q.onRequest.length) box.appendChild(el('p', { class: 'lb-small' }, [L.tbc + ': ' + q.onRequest.join(' · ')]));
        var terms = q.terms; box.appendChild(el('details', {}, [el('summary', {}, [L.terms]), el('p', { class: 'lb-small' }, [terms.payment.concat(terms.cancellation, terms.options || []).join(' ')])]));
      }).catch(function () { box.textContent = 'Connection problem, please try again.'; });
    }, 250);
  }

  function submit(e) {
    e.preventDefault();
    var f = e.target, err = document.getElementById('lb-err'), b = f.querySelector('button');
    err.hidden = true;
    if (!lastQuote || !lastQuote.ok) { err.hidden = false; err.textContent = lastQuote && lastQuote.error || L.capErr; return; }
    var data = payload(); ['name', 'email', 'phone', 'country', 'message', 'website'].forEach(function (k) { if (f.elements[k]) data[k] = f.elements[k].value.trim(); });
    data.source = location.pathname + location.search;
    b.disabled = true; b.textContent = L.sending;
    api('request', data).then(function (r) {
      if (!r.ok) throw new Error(r.error);
      root.innerHTML = '';
      root.appendChild(el('div', { class: 'lb-done' }, [el('h3', {}, [L.received]), el('p', {}, [L.ref + ': ', el('b', {}, [r.ref])]), el('p', {}, [L.check])]));
      root.scrollIntoView({ behavior: 'smooth' });
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: (MODE === 'agent' ? '/partners/bookings/' : '/book/') + 'request-sent', event: true });
      document.dispatchEvent(new CustomEvent('lemara:booked', { detail: r }));
    }).catch(function (x) { b.disabled = false; b.textContent = L.request; err.hidden = false; err.textContent = x.message || 'Error'; });
  }

  function ensureAvail() {
    var base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + st.monthOffset);
    var need = ymd(new Date(base.getFullYear(), base.getMonth() + 2, 1));
    if (availTo && need <= availTo) return;
    var from = availTo || ymd(new Date());
    var to = ymd(new Date(base.getFullYear(), base.getMonth() + 6, 1));
    api('availability', { from: from, to: to }, 'GET').then(function (a) {
      if (!a.ok) return;
      Object.keys(a.busy).forEach(function (k) { busy[k] = (busy[k] || []).concat(a.busy[k]); });
      availFrom = availFrom || a.from; availTo = a.to; render();
    });
  }

  // start
  root.textContent = L.loading;
  var params = new URLSearchParams(location.search);
  if (!params.get('stay') && root.getAttribute('data-stay')) params.set('stay', root.getAttribute('data-stay'));
  if (params.get('stay')) st.stay = params.get('stay');
  var t0 = new Date(), tEnd = new Date(t0.getFullYear(), t0.getMonth() + 6, 1);
  // Show the last known data at once (saved in this browser), then refresh it from the server.
  var cacheKey = 'lemaraInit:' + LANG, firstStay = true, shown = false;
  function apply(c) {
    cat = c;
    if (c.availability && c.availability.ok) { busy = c.availability.busy; availFrom = c.availability.from; availTo = c.availability.to; }
    if (firstStay) {
      firstStay = false;
      if (st.stay && !cat.stays.some(function (s) { return s.code === st.stay; })) st.stay = '';
      if (params.get('stay') === 'relax') st.stay = '';
      if (st.stay) st.transfer = 'T_NGE';
      if (isFamily()) { st.adults = 2; st.children = 2; }
    }
    if (st.arrival && !canStart(st.arrival, nightsSel())) { st.arrival = ''; st.rooms = []; }
    render(); shown = true;
  }
  if (MODE !== 'agent') {
    try {
      var saved = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (saved && saved.t > Date.now() - 864e5 && saved.c && saved.c.ok) apply(saved.c);
    } catch (e) {}
    // first visit: show stays and prices at once (built into the site); dates unlock when availability arrives
    if (!shown && window.LEMARA_SNAP && window.LEMARA_SNAP[LANG]) apply(JSON.parse(JSON.stringify(window.LEMARA_SNAP[LANG])));
  }
  api('init', { from: ymd(t0), to: ymd(tEnd) }, 'GET').then(function (c) {
    if (!c.ok) throw new Error(c.error);
    if (MODE !== 'agent') try { localStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), c: c })); } catch (e) {}
    apply(c); ensureAvail(); if (st.arrival) requote();
  }).catch(function () { if (!shown) root.textContent = 'Sorry, booking is not available right now. Please write to info@lemaraecocamp.com.'; });
})();
