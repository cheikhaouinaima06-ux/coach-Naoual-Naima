/* ============================================================================
   NAOUAL NAIMA — LOGIQUE DU SITE
   ----------------------------------------------------------------------------
   Ce fichier construit les listes répétées à partir de js/data.js, gère la
   navigation entre les quatre pages (sans rechargement), le menu burger,
   l'animation d'apparition au scroll et l'envoi du formulaire de contact.

   👉 Pour modifier les TEXTES du site, ouvrez js/data.js, pas ce fichier.
   ============================================================================ */

(function () {
  'use strict';

  var D = window.SITE_DATA || {};

  /* Signale au CSS que le JavaScript est actif : sans lui, les éléments
     animés restent visibles au lieu d'être masqués en attendant le scroll. */
  document.documentElement.classList.add('js');

  /* ---------- Petits utilitaires ---------------------------------------- */
  function el(id) { return document.getElementById(id); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* Échappe le texte avant insertion en HTML (sécurité + apostrophes sûres). */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* -----------------------------------------------------------------------
     Formes dérivées du téléphone et de l'e-mail.
     Chacun n'est écrit qu'une fois dans js/data.js ; tout le reste est
     calculé ici, pour qu'une future modification n'ait lieu qu'à un endroit.
     ----------------------------------------------------------------------- */

  /* Chiffres seuls : "+212 676 99 68 12" -> "212676996812" (lien WhatsApp). */
  function telChiffres() {
    return String((D.contact && D.contact.telephone) || '').replace(/\D/g, '');
  }

  /* Lien d'appel : "tel:+212676996812". */
  function telLien() {
    var d = telChiffres();
    return d ? 'tel:+' + d : '';
  }

  /* Lien WhatsApp : "https://wa.me/212676996812". */
  function whatsappLien() {
    var d = telChiffres();
    return d ? 'https://wa.me/' + d : '';
  }

  /* Affichage à l'écran : un numéro marocain international devient sa forme
     nationale groupée par deux ("+212676996812" -> "06 76 99 68 12").
     Pour tout autre pays, le numéro est affiché tel qu'il est écrit. */
  function telAffiche() {
    var brut = String((D.contact && D.contact.telephone) || '').trim();
    if (!/^\+212/.test(brut)) return brut;
    var national = '0' + telChiffres().slice(3);
    return national.replace(/(\d{2})(?=\d)/g, '$1 ');
  }

  function emailAdresse() {
    return String((D.contact && D.contact.email) || '').trim();
  }

  function emailLien() {
    var a = emailAdresse();
    return a ? 'mailto:' + a : '';
  }

  /* =========================================================================
     1. CONSTRUCTION DES CONTENUS
     ========================================================================= */

  /* -- Bandeau chiffres (accueil) ---------------------------------------- */
  function renderChiffres() {
    var box = el('chiffres');
    if (!box || !D.chiffres) return;
    box.innerHTML = D.chiffres.map(function (c) {
      return '<div data-reveal>' +
               '<div class="stat-value">' + esc(c.valeur) + '</div>' +
               '<div class="stat-label">' + esc(c.label) + '</div>' +
             '</div>';
    }).join('');
  }

  /* -- Pastille posée sur la photo d'accueil ------------------------------ */
  function renderEncart() {
    if (!D.encart) return;
    if (el('encart-valeur')) el('encart-valeur').textContent = D.encart.valeur;
    if (el('encart-label')) el('encart-label').textContent = D.encart.label;
  }

  /* -- Cartes des spécialités (accueil) ----------------------------------- */
  function renderCartesServices() {
    var box = el('cartes-services');
    if (!box || !D.services) return;
    box.innerHTML = D.services.map(function (s) {
      return '<button class="card" type="button" data-goto="services" data-reveal>' +
               '<span class="card-num">' + esc(s.num) + '</span>' +
               '<span>' +
                 '<h3 class="h-card">' + esc(s.titre) + '</h3>' +
                 '<p>' + esc(s.court) + '</p>' +
               '</span>' +
             '</button>';
    }).join('');
  }

  /* -- Témoignages (accueil) ---------------------------------------------- */
  function renderTemoignages() {
    var box = el('temoignages');
    if (!box || !D.temoignages) return;
    box.innerHTML = D.temoignages.map(function (t) {
      return '<figure style="margin:0" data-reveal>' +
               '<blockquote class="quote-text" style="margin:0">« ' + esc(t.texte) + ' »</blockquote>' +
               '<figcaption class="quote-author">' +
                 '<span class="rule" aria-hidden="true"></span>' +
                 '<span>' + esc(t.auteur) + '</span>' +
               '</figcaption>' +
             '</figure>';
    }).join('');
  }

  /* -- Citation du bandeau de clôture (accueil) --------------------------- */
  function renderCitation() {
    if (!D.citation) return;
    if (el('citation-texte')) el('citation-texte').textContent = '« ' + D.citation.texte + ' »';
    if (el('citation-auteur')) el('citation-auteur').textContent = D.citation.auteur;
  }

  /* -- Parcours (à propos) ------------------------------------------------ */
  function renderParcours() {
    var box = el('parcours');
    if (!box || !D.parcours) return;
    box.innerHTML = D.parcours.map(function (p) {
      return '<div class="timeline-item" data-reveal>' +
               '<span class="timeline-year">' + esc(p.annee) + '</span>' +
               '<div><h3>' + esc(p.titre) + '</h3><p>' + esc(p.texte) + '</p></div>' +
             '</div>';
    }).join('');
  }

  /* -- Certifications (à propos) ------------------------------------------ */
  function renderCertifications() {
    var box = el('certifications');
    if (!box || !D.certifications) return;
    box.innerHTML = D.certifications.map(function (c) {
      return '<div class="cert-item" data-reveal>' +
               '<span class="cert-dot" aria-hidden="true"></span>' +
               '<div>' +
                 '<div class="cert-name">' + esc(c.nom) + '</div>' +
                 '<div class="cert-org">' + esc(c.organisme) + '</div>' +
               '</div>' +
             '</div>';
    }).join('');
  }

  /* -- Principes (à propos) ----------------------------------------------- */
  function renderPrincipes() {
    var box = el('principes');
    if (!box || !D.principes) return;
    box.innerHTML = D.principes.map(function (p) {
      return '<div class="principle" data-reveal>' +
               '<div class="principle-num">' + esc(p.num) + '</div>' +
               '<h3>' + esc(p.titre) + '</h3>' +
               '<p>' + esc(p.texte) + '</p>' +
             '</div>';
    }).join('');
  }

  /* -- Détail des spécialités (page Spécialités) -------------------------- */
  function renderServicesDetail() {
    var box = el('services-detail');
    if (!box || !D.services) return;
    box.innerHTML = D.services.map(function (s) {
      var tags = (s.points || []).map(function (p) {
        return '<span class="service-tag">' + esc(p) + '</span>';
      }).join('');

      var prix = s.prix
        ? '<p class="service-price" style="margin:0">' +
            '<span class="service-price-value">' + esc(s.prix) + '</span>' +
            '<span class="service-price-format">' + esc(s.format) + '</span>' +
          '</p>'
        : '';

      return '<article class="service-row" data-reveal>' +
               '<div class="media ratio-16-11">' +
                 '<picture>' +
                   '<source srcset="images/' + esc(s.image) + '.webp" type="image/webp">' +
                   '<img src="images/' + esc(s.image) + '.jpg" width="1600" height="1100" ' +
                        'loading="lazy" decoding="async" alt="' + esc(s.alt) + '">' +
                 '</picture>' +
               '</div>' +
               '<div>' +
                 '<span class="card-num">' + esc(s.num) + '</span>' +
                 '<h2 class="h-sub">' + esc(s.titre) + '</h2>' +
                 '<p class="body-text">' + esc(s.long) + '</p>' +
                 '<div class="service-tags">' + tags + '</div>' +
                 prix +
               '</div>' +
             '</article>';
    }).join('');
  }

  /* -- Coordonnées : page Contact, bandeau zone, pied de page ------------- */
  function renderContact() {
    var c = D.contact || {};
    var mail = emailAdresse(), mailHref = emailLien();
    var tel = telAffiche(), telHref = telLien(), waHref = whatsappLien();

    /* Blocs d'information de la page Contact */
    var box = el('infos-contact');
    if (box) {
      box.innerHTML =
        infoItem('Zone desservie', esc(c.zone)) +
        infoItem('Email', '<a href="' + esc(mailHref) + '">' + esc(mail) + '</a>') +
        infoItem('Téléphone / WhatsApp',
          '<a href="' + esc(telHref) + '">' + esc(tel) + '</a>' +
          '<span class="info-sep" aria-hidden="true">·</span>' +
          '<a href="' + esc(waHref) + '" target="_blank" rel="noopener">WhatsApp</a>') +
        infoItem('Créneaux', esc(c.creneaux));
    }

    /* Bandeau « zone desservie » en bas de la page Contact */
    if (el('zone-titre')) el('zone-titre').textContent = 'Zone desservie — ' + (c.zone || '');
    if (el('zone-quartiers')) el('zone-quartiers').textContent = c.quartiers || '';

    /* Colonne « Contact » du pied de page */
    var foot = el('footer-contact');
    if (foot) {
      var html = '<span class="footer-heading">Contact</span>' +
        '<a class="footer-link" href="' + esc(mailHref) + '">' + esc(mail) + '</a>' +
        '<a class="footer-link" href="' + esc(telHref) + '">' + esc(tel) + '</a>';
      if (c.instagram) {
        html += '<a class="footer-link" href="' + esc(c.instagram) + '" target="_blank" rel="noopener">Instagram</a>';
      }
      html += '<a class="footer-link" href="' + esc(waHref) + '" target="_blank" rel="noopener">WhatsApp</a>';
      foot.innerHTML = html;
    }

    /* Liste déroulante du formulaire */
    var sel = el('f-type');
    if (sel && D.typesSeance) {
      sel.innerHTML = D.typesSeance.map(function (t) {
        return '<option value="' + esc(t) + '">' + esc(t) + '</option>';
      }).join('');
    }

    /* Année du copyright */
    if (el('annee')) el('annee').textContent = new Date().getFullYear();
  }

  /* -----------------------------------------------------------------------
     Les coordonnées sont aussi recopiées dans le bloc de données structurées
     de index.html, que les moteurs de recherche lisent. On le réaligne ici sur
     js/data.js : modifier l'e-mail ou le téléphone dans ce seul fichier suffit
     donc aussi pour le référencement.

     (Le repli affiché quand JavaScript est désactivé, lui, ne peut pas être
     mis à jour ainsi : par définition aucun script ne s'exécute dans ce cas.
     Ses coordonnées sont écrites en clair dans index.html — voir le README.)
     ----------------------------------------------------------------------- */
  function syncDonneesStructurees() {
    var ld = document.querySelector('script[type="application/ld+json"]');
    if (!ld) return;
    try {
      var data = JSON.parse(ld.textContent);
      data.email = emailAdresse();
      data.telephone = telChiffres() ? '+' + telChiffres() : '';
      ld.textContent = JSON.stringify(data, null, 2);
    } catch (e) { /* JSON modifié à la main : on n'y touche pas */ }
  }

  function infoItem(label, valueHtml) {
    return '<div class="info-item">' +
             '<div class="info-label">' + esc(label) + '</div>' +
             '<div class="info-value">' + valueHtml + '</div>' +
           '</div>';
  }

  /* =========================================================================
     2. ANIMATION D'APPARITION AU SCROLL
     ------------------------------------------------------------------------
     Reprise de la maquette : floatIn .9s cubic-bezier(.22,.7,.25,1).
     Repli : si IntersectionObserver n'existe pas ou si l'utilisateur a demandé
     des animations réduites, tout est affiché immédiatement.
     ========================================================================= */
  var observer = null;

  function initReveal() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      all('[data-reveal]').forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }

    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    scanReveal();
  }

  /* Observe les éléments pas encore pris en charge (y compris ceux qui
     viennent d'être créés en JS ou de redevenir visibles après navigation). */
  function scanReveal() {
    if (!observer) {
      all('[data-reveal]').forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    all('[data-reveal]:not([data-seen])').forEach(function (n) {
      n.setAttribute('data-seen', '1');
      observer.observe(n);
    });
  }

  /* =========================================================================
     3. NAVIGATION ENTRE LES PAGES (sans rechargement)
     ========================================================================= */
  var PAGES = ['accueil', 'apropos', 'services', 'contact'];
  var currentPage = 'accueil';

  function goTo(page, options) {
    if (PAGES.indexOf(page) === -1) page = 'accueil';
    currentPage = page;

    PAGES.forEach(function (p) {
      var node = el('page-' + p);
      if (node) node.hidden = (p !== page);
    });

    /* État actif dans la navigation */
    all('[data-goto]').forEach(function (b) {
      if (b.classList.contains('nav-link') || b.classList.contains('nav-link-m')) {
        if (b.getAttribute('data-goto') === page) {
          b.setAttribute('aria-current', 'page');
        } else {
          b.removeAttribute('aria-current');
        }
      }
    });

    closeMenu();

    /* Le formulaire repart de zéro à chaque arrivée sur la page Contact */
    if (page === 'contact') resetForm();

    if (!options || options.scroll !== false) window.scrollTo(0, 0);

    /* Réarme l'animation pour la page qui vient de s'afficher */
    all('[data-reveal]').forEach(function (n) {
      n.removeAttribute('data-seen');
      n.classList.remove('is-visible');
    });
    if (observer) observer.disconnect();
    scanReveal();

    /* Met à jour le titre du document pour les lecteurs d'écran et l'historique */
    document.title = TITLES[page];
  }

  var TITLES = {
    accueil:  'Naoual Naima — Coach sportive à Casablanca | Running, musculation, nutrition',
    apropos:  'À propos — Naoual Naima, coach sportive à Casablanca',
    services: 'Spécialités — Naoual Naima, coach sportive à Casablanca',
    contact:  'Contact et réservation — Naoual Naima, coach sportive à Casablanca'
  };

  /* Un seul écouteur pour tous les boutons de navigation du site. */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-goto]') : null;
    if (!t) return;
    e.preventDefault();
    goTo(t.getAttribute('data-goto'));
  });

  /* =========================================================================
     4. MENU BURGER
     ========================================================================= */
  function openMenu() {
    var b = el('burger'), m = el('nav-mobile');
    if (!b || !m) return;
    m.hidden = false;
    b.setAttribute('aria-expanded', 'true');
    b.setAttribute('aria-label', 'Fermer le menu de navigation');
  }

  function closeMenu() {
    var b = el('burger'), m = el('nav-mobile');
    if (!b || !m) return;
    m.hidden = true;
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-label', 'Ouvrir le menu de navigation');
  }

  function initMenu() {
    var b = el('burger');
    if (!b) return;
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-expanded') === 'true') { closeMenu(); } else { openMenu(); }
    });
    /* Échap ferme le menu ; le focus revient au bouton. */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        b.focus();
      }
    });
    /* Si l'on repasse en grand écran, le menu mobile ne doit pas rester ouvert. */
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* =========================================================================
     5. FORMULAIRE DE CONTACT
     ------------------------------------------------------------------------
     Validation côté client, puis envoi en AJAX vers Netlify Forms pour rester
     sur la page et conserver l'écran de confirmation de la maquette.
     ========================================================================= */
  var VALIDATIONS = [
    { input: 'f-nom',     error: 'err-nom',     message: 'Merci d’indiquer votre nom.',
      test: function (v) { return v.trim().length >= 2; } },
    { input: 'f-email',   error: 'err-email',   message: 'Merci d’indiquer une adresse email valide.',
      test: function (v) { return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()); } },
    { input: 'f-tel',     error: 'err-tel',     message: 'Numéro de téléphone incomplet.',
      test: function (v) { return v.trim() === '' || v.replace(/\D/g, '').length >= 9; } },
    { input: 'f-message', error: 'err-message', message: 'Décrivez votre demande en quelques mots.',
      test: function (v) { return v.trim().length >= 10; } }
  ];

  function showError(rule, show) {
    var input = el(rule.input), err = el(rule.error);
    if (!input || !err) return;
    var field = input.closest('.field');
    if (show) {
      err.textContent = rule.message;
      err.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      if (field) field.classList.add('has-error');
    } else {
      err.hidden = true;
      input.removeAttribute('aria-invalid');
      if (field) field.classList.remove('has-error');
    }
  }

  function validateForm() {
    var firstInvalid = null;
    VALIDATIONS.forEach(function (rule) {
      var input = el(rule.input);
      if (!input) return;
      var ok = rule.test(input.value);
      showError(rule, !ok);
      if (!ok && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function resetForm() {
    var form = el('contact-form'), sent = el('form-sent'), status = el('form-status');
    if (!form || !sent) return;
    form.hidden = false;
    sent.hidden = true;
    if (status) { status.hidden = true; status.textContent = ''; }
    VALIDATIONS.forEach(function (rule) { showError(rule, false); });
  }

  function initForm() {
    var form = el('contact-form');
    if (!form) return;

    /* L'erreur disparaît dès que le champ redevient valide. */
    VALIDATIONS.forEach(function (rule) {
      var input = el(rule.input);
      if (!input) return;
      input.addEventListener('input', function () {
        if (rule.test(input.value)) showError(rule, false);
      });
      input.addEventListener('blur', function () {
        if (input.value.trim() !== '') showError(rule, !rule.test(input.value));
      });
    });

    var reset = el('form-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        form.reset();
        resetForm();
        var first = el('f-nom');
        if (first) first.focus();
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm()) return;

      var button = el('form-submit');
      var status = el('form-status');
      var original = button ? button.textContent : '';
      if (button) { button.disabled = true; button.textContent = 'Envoi en cours…'; }
      if (status) { status.hidden = true; status.textContent = ''; }

      /* Netlify Forms attend un POST encodé en formulaire à l'adresse de la page. */
      var body = new URLSearchParams(new FormData(form)).toString();

      fetch(form.getAttribute('action') || '/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body
      })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          form.hidden = true;
          el('form-sent').hidden = false;
          form.reset();
        })
        .catch(function () {
          if (status) {
            status.innerHTML = 'L’envoi a échoué. Réessayez dans un instant, ou écrivez directement à ' +
                               '<a href="' + esc(emailLien()) + '">' + esc(emailAdresse()) + '</a>.';
            status.hidden = false;
          }
        })
        .then(function () {
          if (button) { button.disabled = false; button.textContent = original; }
        });
    });
  }

  /* =========================================================================
     6. DÉMARRAGE
     ========================================================================= */
  function init() {
    renderChiffres();
    renderEncart();
    renderCartesServices();
    renderTemoignages();
    renderCitation();
    renderParcours();
    renderCertifications();
    renderPrincipes();
    renderServicesDetail();
    renderContact();
    syncDonneesStructurees();

    initMenu();
    initForm();
    initReveal();

    goTo('accueil', { scroll: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
