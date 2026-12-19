const maps = "https://www.google.com/maps/";
const maxLength = 2048;

function locationOf(stop) {
  return stop.address?.trim() || stop.name?.trim() || "";
}

export function placeUrl(stop) {
  const link = stop.link?.trim();
  if (link && link.length <= maxLength &&
      /^https:\/\/(?:maps\.app\.goo\.gl\/|goo\.gl\/maps\/|(?:www\.)?google\.com\/maps\/|maps\.google\.com\/)[^\s<>"']+$/i.test(link)) {
    return link;
  }
  const query = locationOf(stop);
  const url = maps + "search/?" + new URLSearchParams({api: "1", query});
  return query && url.length <= maxLength ? url : null;
}

function directions(points) {
  const params = new URLSearchParams({
    api: "1", origin: points[0], destination: points[points.length - 1], travelmode: "driving"
  });
  if (points.length > 2) {
    // Pipes separate waypoints, including after URL decoding.
    params.set("waypoints", points.slice(1, -1).map(p => p.split("|").join(" ")).join("|"));
  }
  return maps + "dir/?" + params;
}

export function roadmaps(stops) {
  const points = stops.map(locationOf);
  if (points.some(p => !p)) return [];
  const parts = [];
  for (let from = 0; from < points.length - 1;) {
    // Mobile browsers support up to three intermediate waypoints.
    let to = Math.min(from + 4, points.length - 1);
    let url = directions(points.slice(from, to + 1));
    while (url.length > maxLength) {
      if (--to === from) return [];
      url = directions(points.slice(from, to + 1));
    }
    parts.push({url, from, to});
    from = to;
  }
  return parts;
}

// The optional complete link uses the same format as the original Indore route.
export function fullRoute(stops) {
  if (stops.length < 2) return null;
  let url = maps + "dir/";
  for (const stop of stops) {
    const point = locationOf(stop);
    if (!point || point === "." || point === "..") return null;
    try {
      url += encodeURIComponent(point).split("'").join("%27") + "/";
    } catch {
      return null;
    }
    if (url.length > maxLength) return null;
  }
  return url;
}
