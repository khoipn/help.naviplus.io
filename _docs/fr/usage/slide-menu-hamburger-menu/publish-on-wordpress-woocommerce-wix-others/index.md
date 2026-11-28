---
description: 'Si vous déployez votre site Web sur Shopify, veuillez installer l''application Shopify dédiée ici : <https://apps.shopify.com/pronavi-navigation-design> - Elle est optimisée ...'
lang: fr
layout: default
permalink: /fr/docs/usage/slide-menu-hamburger-menu/publish-on-wordpress-woocommerce-wix-others/
title: Publier sur Squarespace / Autres
---
# Publier sur Squarespace / Autres

> **Sur WordPress ?** Utilisez le [plugin Naviplus Menu Builder]({{ site.baseurl }}/docs/usage/slide-menu-hamburger-menu/publish-on-wordpress/) dédié au lieu de l'intégration manuelle ci-dessous — pas d'éditions de thème, le plugin ouvre le Hamburger Menu à partir de n'importe quel sélecteur CSS que vous choisissez dans l'éditeur.

> **Sur Shopify ?** Installez l'[application Shopify](https://apps.shopify.com/pronavi-navigation-design) dédiée — elle est optimisée pour la plateforme avec des options de publication intégrées.

> **Sur Wix ?** Consultez le guide dédié [Publier sur Wix]({{ site.baseurl }}/fr/docs/usage/slide-menu-hamburger-menu/publishing-on-wix/) — installez l'application Navi+ depuis le Wix App Market et elle s'intègre automatiquement, pas de code. L'intégration manuelle ci-dessous est réservée à Squarespace, Webflow et sites personnalisés.

Cette page couvre la méthode **d'intégration de script manuelle**, qui est le bon chemin pour [Squarespace](https://www.squarespace.com/ "Squarespace"), [Webflow](https://webflow.com/ "Webflow"), [Magento](https://magento-opensource.com/ "Magento"), et les sites Web personnalisés construits avec PHP, Node.js, ou HTML pur. Vous avez les méthodes d'implémentation suivantes :

### 1. Intégrer Navi+ sur Votre Site Web

Cette méthode d'implémentation convient à tous les types de menus que Navi+ prend actuellement en charge, y compris : Bottom Tab Bar, Desktop Mega Menu, Hamburger Menu, Floating Button, et Category Grid. Ce code n'a besoin d'être utilisé qu'une seule fois pour tous les menus.

```html
<!-- Insérez ce code dans le <head> du site Web. (c) naviplus.io -->
<script>(window._navi_setting ||= []).push({
   token: "NAVI123456"
});</script>
&lt;script src="https://live.naviplus.app/start.js" async&gt;&lt;/script&gt;
<!-- Insérez ce code dans le <head> du site Web -->
```

### FAQ (Questions Fréquemment Posées)

<details><summary>Qu'est-ce que le token ?</summary>
<p>Chaque compte Navi+ se voit attribuer un token unique. Vous pouvez voir et copier ce token directement depuis l'en-tête de l'application. Le token est utilisé pour publier votre menu de manière sécurisée.</p>
</details>

<details><summary>Qu'est-ce que https://live.naviplus.app/start.js ?</summary>
<p>C'est l'URL fixe de Navi+ qui contient la logique d'initialisation de l'application. Le script est léger (environ 4 Ko), ce qui lui permet de se charger rapidement sur la plupart des appareils et conditions réseau. Il est livré via Cloudflare et BunnyCDN pour fournir des performances globales stables et une compatibilité fiable avec les navigateurs modernes.</p>
<p>Utiliser la méthode de chargement asynchrone signifie également qu'elle n'affecte pas le processus de chargement du site Web.</p>
</details>

<details><summary>Ce code d'intégration ralentit-il mon site Web ?</summary>
<p>Le code ci-dessous est extrêmement léger et peut être inséré dans votre site Web sans affecter la vitesse (ne prenant que 100 à 200 ms pour le premier chargement et 0 ms pour les chargements suivants), l'expérience client, ou les scores SEO</p>
</details>

<details><summary>Quel est le meilleur endroit pour insérer ce code ?</summary>
<p>Dans la section head (ou aussi tôt que possible). Pourquoi ? Le site Web chargera séquentiellement les ressources pour rendre l'interface. Placer Navi+ le plus tôt possible dans le code HTML aidera votre menu à être prêt à s'afficher dès que possible en attendant que les conditions soient remplies, puis le menu apparaîtra immédiatement. Cela améliore l'expérience utilisateur.</p>
</details>

<details><summary>Comment puis-je savoir si ce code a été intégré avec succès sur mon site Web ?</summary>
<p>Il y a deux façons :</p>
<p><strong>Méthode 1 (pour tout le monde) :</strong></p>
<p>Ouvrez votre site Web avec le suffixe #navidebug-on, par exemple : <a href="https://domain.com#navidebug-on">https://domain.com#navidebug-on</a>. Si le site Web passe en mode Debug, l'intégration fonctionne correctement. Le mode Debug vous aide à identifier facilement les sélecteurs CSS. Utilisez #navidebug-off pour l'éteindre.</p>
<p><strong>Méthode 2 (pour les développeurs) :</strong></p>
<p>Ouvrez les outils d'inspection de votre navigateur, allez dans l'onglet Console, et cherchez un message vert : "Utilisation de Navi+..". Ce message indique que le code a été intégré avec succès.</p>
</details>

***

### 2. Insérer un Menu Navi+ à n'importe quel endroit sur votre site Web

Le code ci-dessous peut être utilisé plusieurs fois sur un site Web avec différentes informations d'insertion (en particulier l'**ID intégré**, tel que SF-123456789). Lorsque le site Web est rendu, le menu sera déployé et affiché à l'endroit où le code est inséré lorsque les conditions sont remplies. Ce type de menu convient à : Desktop Mega Menu, Category Grid, etc.

```html
<!-- Insérez le code où le menu SF-123456789 apparaît. (c) naviplus.io -->
<div class="naviman_app section_naviman_app" id="SF-123456789-container"></div>
<script>(window._navi_setting ||= []).push({
   token: "NAVI123456",
   embed_id: "SF-123456789"
});</script>
&lt;script src="https://live.naviplus.app/start.js" async&gt;&lt;/script&gt;
<!-- Insérez le code où le menu SF-123456789 apparaît -->
```

{% comment %}hint style="info" {% endcomment %} <mark style="color:orange;">Important</mark>**:** Le code ci-dessus utilise le code d'intégration d'exemple <mark style="color:orange;">SF-123456789</mark>. Assurez-vous de le remplacer par votre code d'intégration de menu réel.
{% comment %}endhint{% endcomment %}
