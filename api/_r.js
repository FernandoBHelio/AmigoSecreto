// Cliente mínimo para Upstash Redis (REST). Sin dependencias.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
exports.cmd = async (...args) => {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN },
    body: JSON.stringify(args.map(String)),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
};
exports.PEOPLE = ["Daniel","Fer","Dash","Samu","Chris","Dering","Dylan","Felipe","Ibi","Johel","Ricardo","Valde","Zulay"];
