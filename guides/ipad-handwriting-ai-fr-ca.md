---
title: "Notes manuscrites de mathématiques et de circuits sur iPad avec ChatGPT ou Claude"
description: "Guide en français (Canada) : installer InkDraft, connecter ChatGPT ou Claude et faire relire une équation ou une flèche corrigée sans téléverser une nouvelle capture d’écran."
---

# Notes manuscrites de mathématiques et de circuits sur iPad avec ChatGPT ou Claude

Pour étudier les circuits électriques, la physique ou les mathématiques, la position des exposants et le sens des flèches comptent autant que le texte. Si vous faites corriger une démarche manuscrite dans ChatGPT ou Claude, vous pouvez éviter de reprendre une capture d’écran après chaque correction.

**InkDraft pour iPad** (`inkdraft.org`) est un carnet pour l’Apple Pencil, compatible avec iPadOS 18 ou une version ultérieure. Son connecteur MCP en lecture seule permet à ChatGPT ou Claude de récupérer les images des pages du document ouvert et synchronisé. Après une correction, attendez la synchronisation et demandez une nouvelle lecture dans la même conversation. Le connecteur ne surveille pas vos corrections en permanence et ne modifie pas votre écriture.

**[Télécharger InkDraft dans l’App Store canadien](https://apps.apple.com/ca/app/inkdraft/id6814674280)**. L’écriture locale, les documents et les exportations sont gratuits. Le partage avec un assistant nécessite InkDraft Cloud : le prix annuel affiché dans la boutique canadienne le 23 décembre 2026 est de **14,99 $ CA**. Vérifiez le prix et votre admissibilité à l’essai d’une semaine avant de vous abonner; le renouvellement est automatique sauf annulation. Un compte et un forfait admissibles de ChatGPT ou de Claude sont nécessaires séparément. InkDraft n’inclut pas un abonnement à ces assistants. La disponibilité dépend du pays ou de la région de votre compte Apple; ce lien concerne le Canada, pas la France. La fiche de l’application et le guide officiel de connexion sont actuellement en anglais.

## Quel outil choisir pour vos notes?

| Votre besoin | Flux de travail adapté |
| --- | --- |
| Poser une question occasionnelle au sujet d’un exercice photographié | Joignez une capture d’écran directement à ChatGPT ou Claude; aucun autre carnet n’est nécessaire. |
| Créer un nouveau document ou schéma dans Goodnotes à partir d’une conversation | Le [connecteur officiel de Goodnotes](https://support.goodnotes.com/hc/en-us/articles/15790373823887-Use-Goodnotes-in-ChatGPT-and-Claude) crée de nouveaux documents, mais ne lit pas ceux qui se trouvent déjà dans votre bibliothèque. |
| Rechercher dans les anciens cahiers, les PDF ou les transcriptions audio | Le [connecteur de Notability](https://notability.com/fr/integrations/ai-apps) est adapté à la recherche dans la bibliothèque selon votre forfait. Son [manuel officiel](https://support.gingerlabs.com/en-us/articles/18567238-connect-notability-to-claude-chatgpt-and-other-ai-apps) décrit notamment le texte reconnu; il ne précise pas une transmission des images originales des pages modifiées. |
| Faire relire visuellement une correction de calcul ou de circuit sans nouvel export | InkDraft transmet les images du document actuellement ouvert et peut récupérer les pages modifiées après une première lecture complète dans la même conversation. |

## Essayez une relecture sur une seule page

1. Installez InkDraft depuis l’[App Store canadien](https://apps.apple.com/ca/app/inkdraft/id6814674280), puis ouvrez le panneau **Account & connections** sur l’iPad. Vérifiez d’abord dans le [guide de connexion](https://inkdraft.org/connect) que votre compte ChatGPT ou Claude prend en charge le connecteur, avant de vous abonner. Si InkDraft Cloud est déjà actif, ne l’achetez pas de nouveau. Si vous avez un abonnement existant mais que Cloud est inactif, touchez **Restore Purchases** (restaurer les achats). Si vous n’avez pas d’abonnement et souhaitez utiliser la lecture connectée, choisissez l’offre Cloud affichée pour votre compte Apple. Lors de l’autorisation du connecteur dans ChatGPT ou Claude, utilisez le même compte InkDraft et le même mode de connexion que sur l’iPad (Apple, Google ou courriel). Une adresse courriel identique avec un autre mode de connexion peut correspondre à un autre compte. L’adresse utilisée pour votre assistant peut être différente. Activez le connecteur dans la conversation.
2. Dans un document d’essai, dessinez une résistance, une flèche de courant et une équation. Consultez l’état de synchronisation dans le menu **Document** (icône de page), section **Sync**, et attendez **Synced**. L’enregistrement local ou une synchronisation en attente ne garantit pas encore que l’assistant peut lire la version actuelle. Demandez dans la conversation connectée : « Lis le document complet actuellement ouvert dans InkDraft. Décris le sens de la flèche et l’équation que tu vois sur la page. » Attendez la fin de cette première lecture.
3. Inversez uniquement la flèche dans votre carnet. Attendez de nouveau **Synced**, sans ouvrir une autre conversation. Demandez : « Lis les pages modifiées du document InkDraft et dis-moi si le sens de la flèche a changé. Ne te fonde pas seulement sur ta réponse précédente. »
4. Vérifiez le résultat en comparant la réponse au dessin. Si l’assistant décrit l’ancien dessin, vérifiez la synchronisation et demandez une nouvelle lecture. Une réponse déjà affichée ne se met pas à jour automatiquement. Vérifiez vous-même les interprétations et les calculs.

La [référence technique](https://inkdraft.org/mcp-reference) décrit les outils de lecture complète et de récupération des pages modifiées. Le connecteur transmet des images rendues (les grandes pages peuvent être compressées) plutôt qu’une simple transcription OCR. Seul le document actuellement ouvert et synchronisé est partagé, pas tous les cahiers et dossiers locaux. L’assistant ne peut pas modifier l’encre. Utilisez une page d’essai qui ne contient pas de renseignements sensibles et consultez la [politique de confidentialité](https://inkdraft.org/privacy). Un assistant peut conserver le contenu des pages déjà lues selon les règles de son service.

> Guide publié par l’équipe d’InkDraft. InkDraft pour iPad (`inkdraft.org`) n’est pas affilié à `inkdraft.io`. Ce comparatif repose sur la documentation des produits, et non sur un essai physique de tous les appareils et connecteurs.
