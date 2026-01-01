export async function GET(request: Request) {
  const referer = request.headers.get("referer");

  if (!referer) {
    return Response.redirect("https://rival.rest");
  }

  const res = await fetch("https://api.rival.rest/commands", {
    method: "GET",
    cache: "no-store",
  });

  const data = await res.json();
  return Response.json(data);
}
