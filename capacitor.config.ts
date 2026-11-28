import type { CapacitorConfig } from "@capacitor/cli";
const config: CapacitorConfig = {
  appId: "org.bickriserviceagency.islamalorigine",
  appName: "L’Islam à l’Origine",
  webDir: "out",
  backgroundColor: "#ffffff",
  android: { allowMixedContent: false },
  server: { androidScheme: "https" }
};
export default config;
