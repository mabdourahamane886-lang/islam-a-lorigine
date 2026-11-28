# Application mobile — L’Islam à l’Origine
Fondateur : Abdourahamane Mohamed Bickri.
Identifiant : org.bickriserviceagency.islamalorigine.
Le code Next.js est exporté en fichiers statiques et embarqué dans Capacitor ; aucun server.url distant. Les modules publics existants sont conservés. Les données externes (récitations et recherche documentaire) peuvent nécessiter Internet. Le Web utilise son serveur habituel.
## Android
Node 22, JDK 21, SDK Android. Exécuter npm install, npm run build:mobile, npx cap add android (une fois), npx cap sync android, puis cd android && ./gradlew assembleDebug. Le workflow GitHub effectue ces opérations et publie un APK de test.
## iOS
macOS, Xcode, CocoaPods. npm install, npm run build:mobile, npx cap add ios, npx cap sync ios, npx cap open ios. Signature Apple nécessaire pour distribution sur appareils.
## Limites
Les projets natifs sont générés par le CLI au moment de la compilation. Authentification, paiements, IA, notifications natives et synchronisation distante ne sont pas implémentés. Le cache PWA est réservé aux ressources publiques visitées, pas aux comptes.
