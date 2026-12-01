/* ============================================
   TNR SECURE SERVICES — Contact constants + WhatsApp lead helper
   Single source of truth for all contact info.
   Loaded before nav.js on every page.
   ============================================ */
(function (global) {
  'use strict';

  /* ---------- Contact constants ---------- */
  var CONTACT = {
    phoneDisplay: '+91 83097 27341',
    tel: '+918309727341',
    whatsappDigits: '918309727341',
    whatsappUrl: 'https://wa.me/918309727341',
    email: 'tnrgupta@gmail.com',
    mailtoEmail: 'mailto:tnrgupta@gmail.com',
    // Paste your Google Apps Script Web App URL below when deployed:
    googleSheetWebhookUrl: 'https://script.google.com/macros/s/AKfycbzCpenV1NCtpA7FfccS4dgmH7t-rSMDoGLWMGx6rYs4Dh8EH2y2SGReNi3PV5esl00/exec' 
  };

  /**
   * submitLead(fields)
   *
   * Asynchronously posts lead data to Google Sheets backend and backs up to localStorage.
   * fields: { Name, Mobile, Service, Details, Email, City, Page }
   */
  async function submitLead(fields) {
    var payload = Object.assign({
      Timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      Page: window.location.pathname.split('/').pop() || 'index.html'
    }, fields);

    // 1. Save locally in browser storage as a reliable safety backup
    try {
      var saved = JSON.parse(localStorage.getItem('tnr_saved_leads') || '[]');
      saved.unshift(payload);
      localStorage.setItem('tnr_saved_leads', JSON.stringify(saved.slice(0, 50)));
    } catch (e) {
      console.warn('Storage warning:', e);
    }

    // 2. Dispatch to Google Sheets Web App Webhook
    if (CONTACT.googleSheetWebhookUrl && CONTACT.googleSheetWebhookUrl.trim() !== '') {
      try {
        await fetch(CONTACT.googleSheetWebhookUrl.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        console.warn('Backend webhook network note:', err);
      }
    }

    return payload;
  }

  /**
   * openWhatsAppLead(fields)
   *
   * Builds a prefilled WhatsApp message and opens it in a new tab.
   * fields: plain object — key/value pairs included in the message body.
   */
  function openWhatsAppLead(fields) {
    var lines = ['*New enquiry from TNR SECURE SERVICES website*'];
    Object.keys(fields).forEach(function (key) {
      var value = fields[key];
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        lines.push(key + ': ' + String(value).trim());
      }
    });
    var text = encodeURIComponent(lines.join('\n'));
    var url = CONTACT.whatsappUrl + '?text=' + text;
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }

  /* Utility to view leads saved in this browser */
  function getSavedLeads() {
    try {
      return JSON.parse(localStorage.getItem('tnr_saved_leads') || '[]');
    } catch (e) {
      return [];
    }
  }

  /* Expose globally */
  global.TNR_CONTACT = CONTACT;
  global.submitLead = submitLead;
  global.openWhatsAppLead = openWhatsAppLead;
  global.getSavedLeads = getSavedLeads;

})(window);
