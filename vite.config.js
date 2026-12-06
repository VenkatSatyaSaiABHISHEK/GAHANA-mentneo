import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import quotesHandler from "./api/quotes.js";

function localQuotesApiPlugin() {
  return {
    name: "local-quotes-api",
    configureServer(server) {
      server.middlewares.use("/api/quotes", (req, res) => {
        quotesHandler(req, res);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localQuotesApiPlugin()],
});
