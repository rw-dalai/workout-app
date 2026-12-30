import {QueryClient} from "@tanstack/react-query";

// TANSTACK: richtet den Cache für die ganze App ein, die Standardwerte: https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,                     // einmal wiederholen nach Fehlschlag, Standard 3
      staleTime: 0,                 // so lange gelten Daten als frisch
      refetchOnWindowFocus: true,   // neu laden bei Rückkehr zum Tab
    },
  },
});
