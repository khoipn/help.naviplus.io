---
description: '**Menus Mega Móveis** não são tão comuns em dispositivos móveis quanto Bottom Tab Bar ou Hamburger Menus, porque a área de toque de um Mega Menu é frequentemente muito pequena para os dedos dos usuários. No entanto...'
lang: pt-br
layout: default
permalink: /pt-br/docs/usage/mega-menu-mobile/how-to-use/
title: Como usar?
---
# Como usar?

**Menus Mega Móveis** não são tão comuns em dispositivos móveis quanto Bottom Tab Bar ou Hamburger Menus, porque a área de toque de um Mega Menu é frequentemente muito pequena para os dedos dos usuários. No entanto, às vezes você pode querer manter uma experiência consistente entre desktop e mobile usando um Mega Menu em ambas as plataformas.

Menus Mega Móveis também têm vantagens: são compactos, posicionados abaixo do cabeçalho e não ocupam espaço na tela, pois flutuam na tela. Como um menu de seção, eles rolam junto com a página.

**Principais Benefícios:**

* Funciona perfeitamente em dispositivos móveis e desktop para uma experiência consistente
* Economiza espaço e rola com a página.
* Oferece múltiplos estilos de apresentação com **imagens**, **grades** e layouts **multinível** para uma experiência rica e profissional

**FAQ:**

<details><summary><strong>1. Eu ainda não decidi se vou usar a versão gratuita ou paga. Posso experimentar os modelos de menu profissional?</strong></summary>
<p>Absolutamente! Os grupos de menu são principalmente para ajudar iniciantes a evitar se sentir sobrecarregados por recursos avançados no Navi+ 😄. A melhor maneira é experimentar os menus profissionais para explorar todos os recursos e opções de layout. Depois, você pode simplesmente excluir qualquer menu que não precise ou ache inadequado.</p>
</details>

<details><summary><strong>2. Criar um menu aqui faz com que ele apareça no meu site imediatamente?</strong></summary>
<p>Ainda não. Você precisará <strong>publicar</strong> o menu correto para que ele apareça no seu site. Não se preocupe — é fácil!</p>
</details>

<details><summary><strong>3. E se eu escolher o modelo errado ou cometer um erro?</strong></summary>
<p>Sem problemas. Você pode excluí-lo e criar um novo a qualquer momento. Se você estiver testando um menu e quiser experimentar outro modelo, pode <strong>salvar</strong> o atual como um arquivo de backup e reabri-lo mais tarde. Você pode até <strong>copiar e colar</strong> partes entre menus (abrindo duas abas do navegador) para manter seu trabalho anterior. Sinta-se à vontade para experimentar!</p>
</details>

<details><summary><strong>4. Devo criar apenas um menu ou vários?</strong></summary>
<p>Você deve criar <strong>vários menus</strong>. Apenas o menu <strong>ativo</strong> será exibido no seu site, mas você pode preparar muitas versões — selecionando diferentes modelos ou clonando menus. Menus podem ser configurados para mostrar/ocultar com base no tipo de página (início, produto, coleção...), dispositivo (móvel ou desktop) ou palavras-chave de URL. Então, vá em frente e construa menus que se encaixem em cada situação!</p>
</details>

### Passo 1: Edite a árvore do menu

#### 1.1. Entendendo a Árvore do Menu

A **árvore do menu** é a parte mais importante de qualquer menu — ela define a estrutura.

Aqui está um exemplo de uma árvore de menu de menu mega móvel:

```
Menu
Início  
Catálogo 
- All Mountain  
   - Cruise Flex  
   - Balance Ride
- Freestyle  
   - Park Board  
   - Jib Board  
- Freeride  
Blogs
Suporte  
Mais 
```

Esta é uma árvore de menu de 3 níveis. O nível 1 inclui **Menu, Início**, **Catálogo**, **Suporte, Blogs** e **Mais**. **All-Mountain** é um item de menu de nível 2, com alguns itens filhos: **Cruise Flex** e **Balance Ride**.

Você passará a maior parte do seu tempo construindo esta árvore de menu para o seu site, ajudando os clientes a encontrar o conteúdo que estão procurando.

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FosZUYAtOckjPUD5T8F5q%2FHelp.MenuTree.1.1.0.png?alt=media&#x26;token=c1eec6d7-a0b6-45f5-aea5-6678540a884a" alt="Catalog: A level 1 menu item, displayed as a tab on the tab bar. All-Mountain: Level 2 menu item that appears when you tap on Catalog."><figcaption></figcaption></figure>

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2Fh6AHpLQvuPq0AadY0TOH%2FHelp.MenuTree.1.1.1.png?alt=media&#x26;token=06a10cb0-ab20-44be-a734-a221597a4ea9" alt="Cruise Flex, Balance Ride: Level 3 menu item that appears when you tap on All-Mountain."><figcaption></figcaption></figure>

#### 1.2. Interações Básicas com a Árvore do Menu

Você pode arrastar e soltar itens de menu para cima e para baixo ou para a esquerda e para a direita para mudar sua posição e relacionamentos pai-filho na árvore do menu.

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FMAz90izqLq6bJcZst2rw%2FHelp.MenuTree.1.1.2.png?alt=media&#x26;token=27b190ca-50eb-4272-9ba9-30741e95d33a" alt=""><figcaption></figcaption></figure>

Quando você passar o mouse sobre qualquer item de menu, verá opções adicionais: editar os detalhes do item, excluí-lo da árvore do menu ou copiá-lo e colá-lo em outro lugar.

{% comment %}hint style="info" {% endcomment %}
**Dica:** Você pode copiar um item de menu de um menu para outro abrindo o aplicativo Navi+ em duas abas do navegador.
{% comment %}endhint{% endcomment %}

#### 1.3. IMPORTANTE! Exclua os itens de menu de exemplo e mantenha apenas a estrutura que você deseja.

Esta é uma situação comum ao criar um menu com o Navi+. Quando você cria um novo menu, incluímos um exemplo completo com itens de menu populares para mostrar ideias de layout e permitir que você copie/cole conforme necessário. No entanto, se você é novo no Navi+ e está usando o plano Starter, verá muitos avisos vermelhos (i) para recursos que não estão disponíveis, como fazer upload de imagens ou usar interações avançadas.

Se você gosta desses recursos avançados, considere fazer upgrade para um plano Business ou Elite. Mas se você quiser continuar com o plano Starter, por favor, encontre e exclua os itens de menu com avisos vermelhos (i).

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FE7iIBanCUi5x1wUBoySS%2FHelp.MenuTree.1.1.3.png?alt=media&#x26;token=04573f08-79ed-494b-91a6-f744a5f4779c" alt=""><figcaption></figcaption></figure>

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2Fpstdwu2GBy4wymYsInJe%2FHelp.MenuTree.1.1.3b.png?alt=media&#x26;token=8a2ebfc9-2cbc-4efb-a1b4-fec1fd621ec8" alt=""><figcaption></figcaption></figure>

{% comment %}hint style="info" {% endcomment %}
**Dica Importante:** Quando a confirmação de exclusão aparecer, ative “Não perguntar novamente na próxima vez” para excluir mais rápido.
{% comment %}endhint{% endcomment %}

#### 1.4. Adicione itens de menu à Árvore do Menu

Para adicionar um item de menu, você tem duas opções:

**Opção 1&#x20;**<mark style="background-color:$warning;">**(Não recomendado se você é novo no Navi+)**</mark>**:** Clique em “Adicionar menu” para inserir um item de menu em branco no final da árvore do menu. Este método requer um bom entendimento das configurações do item de menu, que abordaremos abaixo. Pode parecer esmagador no início, então você pode explorar isso mais tarde.

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FP8GKAiPpBlFdnzEM0TiI%2FHelp.MenuTree.1.1.4.png?alt=media&#x26;token=5b87d791-686b-4768-b7dd-d17ff95841c4" alt=""><figcaption></figcaption></figure>

**Opção 2 (Recomendada):** Já preparamos muitos modelos de itens de menu bem projetados para você. Basta copiá-los e colá-los no lugar certo. Depois de terminar sua árvore de menu, basta excluir os modelos não utilizados.

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FjBJUHMA8dTOONOJoOt8S%2FHelp.MenuTree.1.1.5.png?alt=media&#x26;token=e6316df1-e99a-4259-8370-5fc3afaf331a" alt=""><figcaption></figcaption></figure>

<figure><img src="https://4226540503-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F4y2gLTmg4ToH5vkorG8s%2Fuploads%2FChui5Q4pxEpW1cDVoE3E%2FHelp.MenuTree.1.1.5b.png?alt=media&#x26;token=9e29309f-3177-4d89-ac38-d319bba7a541" alt=""><figcaption></figcaption></figure>
