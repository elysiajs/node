# 1.4.7 - 29 Nov 2026
Bug fix:
- [#67](https://github.com/elysiajs/node/issues/67) app.stop() throws "Elysia isn't running" because listen does not set app.server
- websocket ping
- websocket binary message is decoded as text
- server.url is invalid for IPv6 hostname
- beforeExit listener leaks on every listen
- [#56](https://github.com/elysiajs/node/issues/56) set.headers['content-type'] is overridden when returning string or JSON
- [#57](https://github.com/elysiajs/node/issues/57) process doesn't exit on SIGINT, srvx graceful shutdown is now opt-in
- [#58](https://github.com/elysiajs/node/issues/58) routes from async plugin are not served after listen
- [#59](https://github.com/elysiajs/node/issues/59) headers are dropped from chunked Response
- [#61](https://github.com/elysiajs/node/issues/61) app crashes on startup when bundled without node condition
- [#62](https://github.com/elysiajs/node/issues/62) websocket route in sub-app with its own adapter fails
- [#63](https://github.com/elysiajs/node/issues/63) websocket beforeHandle runs twice per upgrade
- websocket upgrade context is never released from store

Change:
- peer dependency elysia is now >= 1.4.22 (for skipFormat on pre-formatted stream)

# 1.4.6 - 20 May 2026
Bug fix:
- use @elysia namespace

# 1.4.5 - 17 Feb 2026
Bug fix:
- request.wsId is undefined when using WebSocket

# 1.4.4 - 9 Feb 2026
Bug fix:
- [#55](https://github.com/elysiajs/node/pull/55) allow node cluster mode as default
- createResponseHandler with more precision headers merging
- simplify ws hook

# 1.4.3 - 5 Jan 2026
Bug fix:
- [#54](https://github.com/elysiajs/node/issues/54) update srvx to 0.10.0
- [#53](https://github.com/elysiajs/node/issues/53) setting cookie and redirecting returns immutable

# 1.4.2 - 4 Nov 2025
Bug fix:
- [#52](https://github.com/elysiajs/node/pull/52) incorrectly constructed responses for 204 status codes
- [#50](https://github.com/elysiajs/node/issues/50) websockets ws.data is `undefined`

# 1.4.1 - 16 Sep 2025
Change:
- use srvx for full Web Standard Compatibility
- remove `@hono/node-server`

Improvement:
- support full WebSocket via crossws
- support `ElysiaFile` `content-type`, and `content-range`

# 1.4.0 - 13 Sep 2025
Improvement:
- support Elysia 1.4

# 1.3.1 - 24 Aug 2025
Change:
- update `@hono/node-server` to 1.19.0
- minimum support for Elysia is set to 1.3.18

# 1.3.0 - 27 May 2025
Change:
- use WebStandard Compatibility via `@hono/node-server`

# 1.2.6 - 21 Feb 2025
Bug fix:
- [#34](https://github.com/elysiajs/node/issues/34) ERR_HTTP_HEADERS_SENT when sending FormData
- [#29](https://github.com/elysiajs/node/issues/29), [#30](https://github.com/elysiajs/node/pull/30) server.reload() causes Uncaught AddrInUse: Address already in use

# 1.2.5 - 1 Feb 2025
Bug fix:
- [#23](https://github.com/elysiajs/node/issues/23) Response body object should not be disturbed or locked

# 1.2.4 - 1 Feb 2025
Change:
- Support Elysia 1.2.11

Bug fix:
- [#23](https://github.com/elysiajs/node/issues/23) Response body object should not be disturbed or locked
- [#15](https://github.com/elysiajs/node/issues/15) Possibly fix `ReadableStream` duplex issue?
- [#14](https://github.com/elysiajs/node/issues/14) ReadableStream has already been used if request is reference multiple time
- [#18](https://github.com/elysiajs/node/issues/18) reading cookie cause an error
- Unable to set response status when error is thrown

# 1.2.3 - 27 Dec 2024
Bug fix:
- async module doesn't load (eg. @elysiajs/swagger)

# 1.2.2 - 27 Dec 2024
Bug fix:
- Set minimum Elysia version to 1.2.7
- Response doesn't reconcile when handler return `Response` is used with `mapResponse`
- [#11](https://github.com/elysiajs/node/pull/11) `Content-Length` with `UTF-8` 2-byte characters
- Ponyfill for `fs.openAsBlob` and `Promise.withResolve`

# 1.2.1 - 25 Dec 2024
Change:
- Set minimum Elysia version to 1.2.3

Bug fix:
- decorator name with space is not working

# 1.2.0 - 24 Dec 2024
Feature:
- init
