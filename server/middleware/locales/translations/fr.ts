export default {
  "an_error_occurred": "une erreur s'est produite",
  "not_authorized": "non autorisé",
  "something_went_wrong": "quelque chose n'allait pas",
  "refresh": "Quelque chose a mal tourné. Veuillez rafraîchir la page.",
  "serverTooBusy": "serveur trop occupé",
  "signIn": {
    "passwordIncorrect": "mot de passe incorrect",
    "fieldsMustBeFilled": "tous les champs sont obligatoires",
    "emailNotValid": "e-mail non valide",
    "passwordNotStrong": "Mot de passe pas assez fort",
    "emailNotCorrect": "email incorrect",
    "validateYourAccount": "vous devez d'abord valider votre compte",
    "signInMethodNotValid": "Méthode de connexion non valide",
  },
  "signUp": {
    "nameNotValid": "Le nom n'est pas valide",
    "userNotAdded": "impossible d'ajouter l'utilisateur",
    "emailAlreadyExist": "Le courriel existe déjà",
    "something_went_wrong_please_try_another_email": "quelque chose a mal tourné s'il vous plaît essayez un autre email",
    "invalidEmail": "Veuillez vérifier si ce courriel est exact."
  },
  "emailVerify": {
    "cantVerifyAccount": "impossible de vérifier votre compte",
    "something_went_wrong!_please_try_again_later": "quelque chose s'est mal passé! veuillez réessayer plus tard",
    "emailNoLongerValid": "La vérification par e-mail a expiré. Veuillez demander un nouvel e-mail de vérification",
    "alreadyVerified": "compte déjà vérifié, vous pouvez vous connecter maintenant 👍",
    "needToVerify": "Vous devez d'abord vérifier votre compte"
  },
  "subscription": {
    "alreadySubscriberToPlan": "Vous êtes déjà abonné à ce plan! Choisissez un autre plan d'abonnement"
  },
  "rentals": {
    "canNotCancel": "operation can not be canceled",
    "maxPerM": "max books per month reached",
    "maxConcurrentBooks": "max concurrent books to borrow has been reached"
  },
  "user": {
    "logInFirst": "vous devez d'abord être connecté",
    "inputsError": "les données fournies ne sont pas correctes",
    "cantFindAccount": "nous n'avons pas pu trouver le compte",
    "cantModifyAccount": "impossible de modifier le compte",
    "noFavs": "vous n'avez pas encore ajouté de favoris",
    "operationNotAcknowledged": "Opération non autorisée",
    "noAddress": "Aucune adresse fournie",
    "noPhoneNumber": "Aucun numéro de téléphone fourni",
    "noActiveSubscription": "no active subscription",
    "noSubscriptionFound": "Pour emprunter des livres, vous aurez besoin d'un abonnement actif. Consultez nos plans et commencez à lire aujourd'hui! ",
    "maxAddresses": "Adresses maximales atteintes, supprimer les adresses non valides ou la mettre à jour",
    "maxSavingBook": "max saves books allowed reached, remove some bookmarks and retry",
    "subscriptionSuspended": "Votre abonnement est suspendu! Veuillez renouveler votre abonnement pour continuer à lire",
    "subscriptionExpired": "Votre abonnement est suspendu! Veuillez renouveler votre abonnement pour continuer à lire",
    // "verificationCodeExpired":"La vérification par e-mail a expiré. Veuillez demander un nouvel e-mail de vérification"
  },
  "resource": {
    "bookNotAdded": "le livre n'est pas encore ajouté ou n'est plus disponible",
    "searchInputNotValid": "votre texte de recherche n'est pas valide",
    "nothingFound": "rien n'est trouvé",
    "noBooksFound": "nous n'avons trouvé aucun livre",
    "noMatch": "aucune correspondance n'a été trouvée",
    "reqError": "Erreur survenue lors du stockage des données",
    "bookDataNotAvailable": "Les données de livre sont actuellement indisponibles.",
    "bookNoLongerAvailable": "Malheureusement, ce livre n'est plus disponible.",
    "ThatsAll": "C'est tout pour l'instant, revenez après un moment",
    "wrongUrl": "quelque chose ne va pas dans votre URL",
    "noSimilarFound": "Aucun livre similaire n'a été trouvé",
    "maxRequests": "Demandes maximales atteintes ",
    "noCopyAvailable": "Il n'y a pas de copie disponible"
  },
  "urls": {
    "noLinksFound": "Aucun lien url trouvé pour ce live, peut-être parce que le live n'est plus disponible"
  },
  "sendEmail": {
    "sendEmailError": "Quelque chose a mal tourné lors de l'envoi de courrier",
    "sendEmailInterval": "",
    "accountVerification": "vérification de compte",
    "bookRequested": "Le livre demandé est disponible"
  },
  "jwt": {
    "session_expired": "SESSION EXPIRÉE. veuillez vous connecter pour continuer",
    "invalid_signature": "quelque chose a mal tourné. s'il vous plaît connectez-vous à nouveau"
  },
  "passwordUpdate": {
    "notUpdated": ""
  },
  "deals": {
    "notFound": "Il n'y a pas d'offres pour ce livre"
  },
  "rateLimit": {
    "urls": {
      "visiter": "Vous avez dépassé le nombre maximum de tentatives, inscrivez-vous pour plus de téléchargements",
      "user": "Vous avez dépassé le nombre maximum de téléchargements, mettez à jour votre plan pour plus de téléchargements "
    },
    "user": "Trop de demandes, réessayez après un moment",
    "default": "Beaucoup de demandes, veuillez patienter quelques minutes et réessayer",
    "requestBook": "Trop de demandes, vous avez dépassé le nombre maximum de commandes par semaine"
  },
  "specs": {
    "NoRank": "Cet appareil n’est pas enregistré! Veuillez sélectionner dans la liste ci-dessus"
  },
  "cantTranslate": "Le texte n'a pu être traduit.",
  "noData": "Il n'y a pas de données disponibles"
} as const
