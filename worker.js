import { onRequestGet } from "./functions/api/noticias.js";

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname === "/api/noticias") {
      return onRequestGet();
    }
    return env.ASSETS.fetch(request);
  }
};
