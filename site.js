const methods={
 mod:['Modrinth App','https://modrinth.com/app','Urbanos-Complet.mrpack','Ouvre le fichier .mrpack avec Modrinth App, puis confirme la création du profil.'],
 cf:['CurseForge','https://www.curseforge.com/download/app','Urbanos-CurseForge.zip','Dans Minecraft, choisis « Importer » puis sélectionne le ZIP sans le décompresser.'],
 prism:['Prism Launcher','https://prismlauncher.org/download/','Urbanos-Complet.mrpack','Choisis « Ajouter une instance », puis « Importer » et sélectionne le fichier .mrpack.'],
 direct:['Forge','https://files.minecraftforge.net/net/minecraftforge/forge/index_1.20.1.html',null,'Crée un profil séparé avec Minecraft Java 1.20.1 et Forge 47.4.28. Lance-le une fois, puis ferme le jeu.']
};
const panel=document.getElementById('guide');
function render(key){
 const [name,site,file,instruction]=methods[key],direct=!file;
 const steps=direct?[instruction,'Place le fichier .jar téléchargé dans le dossier <code>mods</code> de ce profil, sans le décompresser.','Relance Forge et rejoins Urbanos. Pour éviter la saisie de l’empreinte, importe plutôt un profil complet.']:[key==='cf'?'Télécharge le profil CurseForge.':'Télécharge le pack complet.',instruction,key==='cf'?'Lance Urbanos, rejoins le serveur et accepte la synchronisation après vérification.':'Clique sur Jouer, puis Multijoueur → Urbanos.'];
 panel.innerHTML='<div><h3>'+(direct?'Installation manuelle':name)+'</h3><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol></div><div class="get"><a class="btn" href="'+(direct?files[0].downloads[0]:'packs/'+file+'?v=10')+'" download><svg><use href="#dl"/></svg>'+(direct?'AutoModpack .jar':key==='cf'?'Télécharger le ZIP':'Télécharger le pack')+'</a><small>'+(direct?'AutoModpack 4.0.7 · Forge':key==='cf'?'Profil léger · .zip':'30 mods · .mrpack · environ 216 Mio à installer')+'</small><a class="external" href="'+site+'" target="_blank" rel="noopener">Obtenir '+name+'</a></div>';
 document.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===key)));
}
document.querySelectorAll('[data-key]').forEach(b=>b.addEventListener('click',()=>render(b.dataset.key)));
render('mod');

const copyIp=document.getElementById('copier');
copyIp.addEventListener('click',async()=>{
 const code=document.getElementById('adresse');
 try { await navigator.clipboard.writeText(code.textContent);copyIp.textContent='Adresse copiée'; }
 catch { const r=document.createRange();r.selectNodeContents(code);const s=window.getSelection();s.removeAllRanges();s.addRange(r);copyIp.textContent='Sélectionnée • Ctrl+C'; }
 setTimeout(()=>copyIp.textContent='Copier l’adresse',2600);
});
