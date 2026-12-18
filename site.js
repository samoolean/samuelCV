// Samuel Choisi : petits comportements communs à toutes les pages
{
  // Bouton « Télécharger le CV en PDF » : ouvre l'impression (choisir « Enregistrer en PDF »).
  // Masqué quand la page est affichée dans un cadre (aperçu), où l'impression est bloquée.
  const pr = document.getElementById('print');
  if (pr) {
    let framed = true;
    try { framed = window.self !== window.top; } catch (e) { framed = true; }
    if (framed) pr.hidden = true;
    pr.addEventListener('click', () => { try { window.print(); } catch (e) {} });
  }

  // Boutons « Copier » : <button data-copy="texte" data-out="id-du-message">
  document.querySelectorAll('[data-copy]').forEach((b) => {
    b.addEventListener('click', async () => {
      const out = document.getElementById(b.dataset.out);
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        if (out) out.textContent = 'Adresse copiée';
      } catch (e) {
        if (out) out.textContent = 'Copie impossible ici : sélectionnez le texte à la main.';
      }
      setTimeout(() => { if (out) out.textContent = ''; }, 3000);
    });
  });
}
