import { renderToReadableStream } from "react-dom/server";
import type { HandleDocumentRequestFunction } from "react-router";
import { ServerRouter } from "react-router";

/**
 * Renders a page during the build-time pre-render.
 *
 * Every page is static HTML, so the render always waits for all content
 * before responding. That makes the default entry's bot check (isbot) and
 * Node stream helpers (@react-router/node) unnecessary (W-0175).
 */
const handleRequest: HandleDocumentRequestFunction = async (
  request,
  responseStatusCode,
  responseHeaders,
  routerContext,
) => {
  let status = responseStatusCode;
  const body = await renderToReadableStream(
    <ServerRouter context={routerContext} url={request.url} />,
    {
      signal: request.signal,
      onError(error: unknown) {
        status = 500;
        console.error(error);
      },
    },
  );
  await body.allReady;
  responseHeaders.set("Content-Type", "text/html");
  return new Response(body, { headers: responseHeaders, status });
};

export default handleRequest;
