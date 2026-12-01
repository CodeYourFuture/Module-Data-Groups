function parseQueryString(queryString) {
  const queryParams = {};

  if (!queryString) {
    return queryParams;
  }

  for (const pair of queryString.split("&")) {
    if (pair.length === 0) {
      continue;
    }

    const separatorIndex = pair.indexOf("=");
    const encodedKey = separatorIndex === -1 ? pair : pair.slice(0, separatorIndex);
    const encodedValue = separatorIndex === -1 ? "" : pair.slice(separatorIndex + 1);

    const key = decodeURIComponent(encodedKey.replace(/\+/g, " "));
    const value = decodeURIComponent(encodedValue.replace(/\+/g, " "));

    if (!Object.prototype.hasOwnProperty.call(queryParams, key)) {
      Object.defineProperty(queryParams, key, {
        value,
        enumerable: true,
        configurable: true,
        writable: true,
      });
    } else if (Array.isArray(queryParams[key])) {
      queryParams[key].push(value);
    } else {
      queryParams[key] = [queryParams[key], value];
    }
  }

  return queryParams;
}

module.exports = parseQueryString;
