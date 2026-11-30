
export default {
  async fetch(_request, _env) {
    return new Response("SHOROFU ARTWORK STUDIO API IS READY", {
      headers: {
        "Content-Type": "text/plain"
      }
    });
  }
};
