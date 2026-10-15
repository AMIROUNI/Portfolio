/* =========================================================
   config.js — every external link in ONE editable place.
   =========================================================
   TODO (owner): replace the placeholders below with your real
   profile / repository URLs. Buttons whose link is still a
   placeholder are HIDDEN automatically (no dead links).
   ========================================================= */

window.CONFIG = (function () {
  'use strict';

  /* TODO: set your real GitHub profile URL, e.g. "https://github.com/amirouni" */
  var github = 'https://github.com/';

  /* TODO: set your real LinkedIn profile URL */
  var linkedin = 'https://www.linkedin.com/';

  return {
    github: github,
    linkedin: linkedin,

    /* TODO: add repo URLs to show "View code" buttons on the projects */
    projects: {
      deephire: '',   // TODO
      optiplan: '',   // TODO
      bqube: ''       // TODO
    },

    /* CV file — drop your PDF at assets/Amir_Ouni_CV.pdf */
    cv: 'assets/Amir_Ouni_CV.pdf',

    email: 'amirouni162@gmail.com',
    phone: '+216 25 267 414',
    city: 'Ariana, Tunisia',

    /* A URL counts as "ready" only if it differs from the bare placeholder */
    isReady: function (url) {
      if (!url || typeof url !== 'string') return false;
      var u = url.trim().replace(/\/+$/, '');
      if (!u) return false;
      return u !== 'https://github.com' && u !== 'https://www.linkedin.com';
    }
  };
})();
