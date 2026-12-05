export function triggerResumePrint(filename = 'Gideon-Yebei-Resume.pdf'): void {
  if (!import.meta.client || typeof window === 'undefined')
    return;

  const previousTitle = document.title;
  const cleanTitle = filename.replace(/\.pdf$/i, '').trim() || previousTitle;
  let restored = false;

  const resumeEl = document.querySelector<HTMLElement>('.resume-document');
  const dynamicPageStyle = document.createElement('style');
  dynamicPageStyle.setAttribute('data-resume-single-page', 'true');

  if (resumeEl) {
    // 186mm printable width (210mm page width - 2 * 12mm horizontal padding)
    const sandbox = document.createElement('div');
    sandbox.setAttribute('data-resume-print-sandbox', 'true');
    sandbox.style.cssText = `
      position: fixed;
      left: -9999px;
      top: 0;
      width: 186mm;
      padding: 0;
      margin: 0;
      font-size: 9pt;
      line-height: 1.4;
      visibility: hidden;
      pointer-events: none;
    `;

    const sandboxStyle = document.createElement('style');
    sandboxStyle.textContent = `
      [data-resume-print-sandbox] .resume-document {
        font-size: 9pt !important;
        line-height: 1.4 !important;
      }
      [data-resume-print-sandbox] .resume-document > * + * {
        margin-top: 8pt !important;
      }
      [data-resume-print-sandbox] .resume-document p,
      [data-resume-print-sandbox] .resume-document li {
        font-size: 8.5pt !important;
        line-height: 1.38 !important;
      }
      [data-resume-print-sandbox] .resume-document h3 {
        font-size: 9.5pt !important;
        line-height: 1.3 !important;
      }
      [data-resume-print-sandbox] .resume-header {
        display: block !important;
        margin-bottom: 8pt !important;
        border: 1pt solid #94a3b8 !important;
      }
      [data-resume-print-sandbox] .resume-identity-cell {
        padding: 8pt 10pt !important;
      }
      [data-resume-print-sandbox] .resume-name {
        font-size: 18pt !important;
        line-height: 1.15 !important;
      }
      [data-resume-print-sandbox] .resume-headline {
        font-size: 8.5pt !important;
      }
      [data-resume-print-sandbox] .resume-contact-grid {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
      [data-resume-print-sandbox] .resume-contact-grid > .bento-cell {
        padding: 4pt 8pt !important;
      }
      [data-resume-print-sandbox] .resume-section {
        padding-top: 8pt !important;
        margin-top: 8pt !important;
        border-top: none !important;
      }
      [data-resume-print-sandbox] .resume-section-heading {
        font-size: 9pt !important;
        padding-bottom: 2.5pt !important;
        margin-bottom: 6pt !important;
      }
      [data-resume-print-sandbox] .resume-skills-grid {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 1pt !important;
      }
      [data-resume-print-sandbox] .resume-skill-bento {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 1pt !important;
      }
      [data-resume-print-sandbox] .resume-skill-bento > .bento-cell,
      [data-resume-print-sandbox] .resume-project-stack-grid > .bento-cell {
        padding: 2.5pt 5pt !important;
        font-size: 7.5pt !important;
      }
      [data-resume-print-sandbox] .resume-project-stack-grid {
        display: grid !important;
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
        gap: 1pt !important;
      }
      [data-resume-print-sandbox] .resume-project-stack-grid.grid-cols-1 {
        grid-template-columns: 1fr !important;
      }
      [data-resume-print-sandbox] .resume-project-stack-grid.grid-cols-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
      [data-resume-print-sandbox] .print\\:col-span-2 {
        grid-column: span 2 / span 2 !important;
      }
      [data-resume-print-sandbox] .print\\:col-span-3 {
        grid-column: span 3 / span 3 !important;
      }
    `;

    const clone = resumeEl.cloneNode(true) as HTMLElement;
    clone.className = 'resume-document';
    clone.style.cssText = 'width: 100%; max-width: none; margin: 0; padding: 0; border: none;';
    clone.querySelectorAll('.no-print').forEach(el => el.remove());

    sandbox.appendChild(sandboxStyle);
    sandbox.appendChild(clone);
    document.body.appendChild(sandbox);

    const measuredPx = clone.getBoundingClientRect().height;
    sandbox.remove();

    // 20mm vertical padding (10mm top + 10mm bottom) + 2mm micro-buffer
    const exactHeightMm = Math.ceil(measuredPx * (25.4 / 96)) + 22;

    dynamicPageStyle.textContent = `
      @page {
        size: 210mm ${exactHeightMm}mm !important;
        margin: 0 !important;
      }
      @media print {
        html,
        body,
        #__nuxt,
        .resume-page-wrapper,
        .resume-document {
          height: auto !important;
          min-height: 0 !important;
          overflow: visible !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .resume-page-wrapper {
          box-sizing: border-box !important;
          padding: 10mm 12mm !important;
        }
        .resume-document p,
        .resume-document li {
          font-size: 8.5pt !important;
          line-height: 1.38 !important;
        }
        .resume-document h3 {
          font-size: 9.5pt !important;
          line-height: 1.3 !important;
        }
        * {
          break-inside: auto !important;
          page-break-inside: auto !important;
          break-before: auto !important;
          page-break-before: auto !important;
          break-after: auto !important;
          page-break-after: auto !important;
        }
      }
    `;
    document.head.appendChild(dynamicPageStyle);
  }

  const cleanup = () => {
    if (restored)
      return;
    restored = true;
    document.title = previousTitle;
    dynamicPageStyle.remove();
    window.removeEventListener('afterprint', cleanup);
    window.removeEventListener('focus', cleanup);
  };

  document.title = cleanTitle;
  window.addEventListener('afterprint', cleanup, { once: true });
  setTimeout(() => {
    window.addEventListener('focus', cleanup, { once: true });
  }, 500);

  window.print();
}
