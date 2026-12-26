/***********************************************
> deleteHeader_RC by MOUNT (dinhtunz)
***********************************************/

const strip = new Set([
  "x-revenuecat-etag",
  "if-none-match",
  "if-modified-since"
]);

const headers = Object.assign(
  {},
  typeof $request !== "undefined" && $request && $request.headers ? $request.headers : {}
);

for (const key of Object.keys(headers)) {
  if (strip.has(key.toLowerCase())) {
    delete headers[key];
  }
}

$done({ headers });
