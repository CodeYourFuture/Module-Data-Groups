function parseQueryString(queryString) {
  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }
  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    if (pair === "") continue;

    const [key, ...values] = pair.split("=");

    const decodedKey = decodeURIComponent(key.replace(/\+/g, " "));
    const value = decodeURIComponent(values.join("=").replace(/\+/g, " "));

    if (Object.hasOwn(queryParams, decodedKey)) {
      queryParams[decodedKey] = [].concat(queryParams[decodedKey], value);
    } else {
      queryParams[decodedKey] = value;
    }
  }

  return queryParams;
}

module.exports = parseQueryString;
