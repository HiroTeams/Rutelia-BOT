# Rutelia bot

Steps to run this project:

1. Run `npm i` command
2. Setup database settings inside `ormconfig.json` file
3. Run `npm start` command
</br>
Liste des commandes: </br>
</br>
```+help``` - commande d'aide </br>
```+ban [@mention|id|pseudo#tag] [raison]``` - Bannir un utilisateur </br>
```+kick [@mention|id|pseudo#tag] [raison]``` - Kick un utilisateur </br>
```+mute [@mention|id|pseudo#tag] [raison]``` - Mute un utilisateur </br>
```+role [@mention|id|pseudo#tag] [@role|id|nom]``` - Mettre un role à un utilisateur </br>
```+tempban [@mention|id|pseudo#tag] [1w, 4d, 10h, 20m,...] [raison]``` - Bannir un utilisateur temporairement </br>
```+tempmute [@mention|id|pseudo#tag] [1w, 4d, 10h, 20m,...] [raison]``` - Mute un utilisateur temporairement </br>
```+unban [id|pseudo#tag]``` - Débannir un utilisateur </br>
```+unmute [@mention|id|pseudo#tag]``` - Démute un utilisateur </br>
```+unwarn [@mention|id|pseudo#tag] [numéro]``` - Retirer un warn à un utilisateur </br>
```+warnlist [@mention|id|pseudo#tag]``` - Voir la liste de warn d'un utilisateur </br>
```+warn [@mention|id|pseudo#tag] [raison]``` - Warn un utilisateur </br>
```+giveaway [1w, 4d, 10h, 20m,...] [winner] [description]``` - Commencer un giveaway </br>
```+mcpestats``` - Message status du serveur pocketmine </br>
```+setboosterchannel [id]``` - Mettre le salon qui affichera le nombre de boosts </br>
```+setmemberchannel [id]``` - Mettre le salon qui affichera le nombre de joueurs</br>
```+setonlinechannel [id]``` - Mettre le salon qui affichera le nombre de joueurs en ligne</br>
```+setchannel [join|quit] [id]``` - Channel où envoyer les messages de bienvenue et de quitte</br>
```+close``` - Fermer un ticket</br>
```+createticket``` - Créer un message de creation de ticket à réaction</br>
```+ticketchannel [id]``` - Mettre la catégorie sur laquelle seront crée les tickets</br>
</br>
Nombre de commandes: 21</br>
