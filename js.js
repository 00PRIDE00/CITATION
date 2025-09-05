let list_citation = [
    "La patience est l’art d’espérer.",
    "Le silence est parfois la plus belle des réponses.",
    "La plus grande richesse est la sagesse.",
    "Chaque jour est une nouvelle chance de recommencer.",
    "Le courage n’est pas l’absence de peur, mais la capacité de la vaincre.",
    "La connaissance parle, mais la sagesse écoute.",
    "Le bonheur ne dépend pas de ce que l’on possède, mais de ce que l’on apprécie.",
    "Il faut viser la lune, car même en cas d’échec on atterrit parmi les étoiles.",
    "La vraie liberté commence là où finit la peur.",
    "Le temps est le meilleur professeur, mais malheureusement il tue tous ses élèves.",
    "Rien de grand ne s’est accompli sans passion.",
    "La simplicité est la sophistication suprême.",
    "La gratitude transforme ce que nous avons en suffisance.",
    "Un voyage de mille lieues commence toujours par un pas.",
    "Le plus grand secret du bonheur, c’est d’être bien avec soi-même.",
    "Celui qui déplace une montagne commence par déplacer de petites pierres.",
    "Le savoir est une arme, mais la sagesse est un bouclier.",
    "Chaque échec est une leçon déguisée.",
    "Le changement est douloureux, mais rien n’est plus douloureux que de rester figé.",
    "La vraie force réside dans la maîtrise de soi.",
    "Les rêves ne fonctionnent que si tu travailles dur.",
    "La lumière brille toujours après l’obscurité.",
    "Ne cherche pas la perfection, cherche l’amélioration.",
    "Le temps perdu ne se rattrape jamais.",
    "L’espoir est la dernière chose qui meurt.",
    "Apprends à danser sous la pluie au lieu d’attendre que l’orage passe.",
    "Un esprit calme est plus fort qu’une tempête.",
    "La réussite ne vient pas à toi, tu vas vers elle.",
    "La vraie grandeur est d’être maître de soi-même.",
    "Chaque sourire est une victoire sur la tristesse."
]
;
function citation()
{
   if(document.querySelector("p"))
    {
        document.querySelector("p").remove();
    }

    const box=document.getElementById("box");
    let p=document.createElement("p");
    p.innerHTML=list_citation[Math.floor(Math.random()*list_citation.length)];
    box.appendChild(p);
     
}


