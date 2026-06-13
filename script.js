// ===== PANIER =====
let panier = [];

function ajouterAuPanier(btn, nom, prix) {
  const card = btn.closest('.plat-card');
  const qteZone = card.querySelector('.quantite-zone');
  const qteSpan = card.querySelector('.qte');

  // Vérifie si le plat est déjà dans le panier
  const existing = panier.find(p => p.nom === nom);

  if (existing) {
    existing.quantite++;
    qteSpan.textContent = existing.quantite;
  } else {
    panier.push({ nom, prix, quantite: 1 });
    qteZone.style.display = 'block';
    btn.innerHTML = '<i class="fas fa-check"></i> Ajouté';
    btn.classList.add('ajoute');

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-plus"></i> Ajouter';
      btn.classList.remove('ajoute');
    }, 1500);
  }

  mettreAJourCompteur();
}

function mettreAJourCompteur() {
  const total = panier.reduce((sum, p) => sum + p.quantite, 0);
  document.getElementById('compteur-panier').textContent = total;
  document.getElementById('nb-plats').textContent = total;

  const btnCommander = document.getElementById('btn-commander');
  if (btnCommander) {
    btnCommander.disabled = total === 0;
  }
}

function voirCommande() {
  if (panier.length === 0) {
    alert('Veuillez sélectionner au moins un plat !');
    return;
  }
  // Sauvegarde le panier dans localStorage
  localStorage.setItem('panier', JSON.stringify(panier));
  window.location.href = 'commande.html';
}