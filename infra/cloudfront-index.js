function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri === '/en') {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: '/en/' } },
    };
  }
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  }
  return request;
}
