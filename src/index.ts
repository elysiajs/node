import type {
	Server as NodeServer,
	IncomingMessage,
	ServerResponse
} from 'http'
import type {
	Http2Server,
	Http2ServerRequest,
	Http2ServerResponse
} from 'http2'

import type { ElysiaAdapter } from 'elysia'
import { WebStandardAdapter } from 'elysia/adapter/web-standard'

import type { Server } from 'elysia/universal'
import { isNumericString, randomId } from 'elysia/utils'

// node entry directly: bundlers without the node condition pick the generic build (#61)
import { serve } from 'crossws/server/node'

import { createWebSocketAdapter, type NodeWebSocketContext } from './ws'

import {
	mapCompactResponse,
	mapEarlyResponse,
	mapResponse,
	createStaticHandler
} from './handle'

export const node = () => {
	const ws = createWebSocketAdapter()

	return {
		...WebStandardAdapter,
		name: '@elysiajs/node',
		handler: {
			mapCompactResponse,
			mapEarlyResponse,
			mapResponse,
			createStaticHandler
		},
		ws: ws.handler,
		listen(app) {
			return (options, callback) => {
				if (typeof options === 'string') {
					if (!isNumericString(options))
						throw new Error('Port must be a numeric value')

					options = parseInt(options)
				}

				const fetch = (request: Request) => app.fetch(request)

				// gracefulShutdown: srvx's SIGINT handler blocks Node's default exit (#57), opt-in only
				const serverOptions: Parameters<typeof serve>[0] =
					typeof options === 'number'
						? ({
								port: options,
								silent: true,
								gracefulShutdown: false,
								websocket: ws.createConfig(app),
								fetch,
								reusePort: true
							} as any)
						: {
								reusePort: true,
								gracefulShutdown: false,
								...options,
								silent: true,
								websocket: ws.createConfig(app),
								fetch
							}

				const server = serve(serverOptions)
				const nodeServer = server.node?.server as
					| NodeServer<typeof IncomingMessage, typeof ServerResponse>
					| Http2Server<
							typeof IncomingMessage,
							typeof ServerResponse,
							typeof Http2ServerRequest,
							typeof Http2ServerResponse
					  >
					| undefined

				// @ts-ignore
				const hostname = server.serveOptions.host ?? 'localhost'
				const port = server.options.port

				const onBeforeExit = () => {
					if (app.server !== serverInfo) return

					server.close()

					if (app.event.stop)
						for (let i = 0; i < app.event.stop.length; i++)
							app.event.stop[i].fn(this)
				}

				const serverInfo: Server = {
					...server,
					id: randomId(),
					development: process.env.NODE_ENV !== 'production',
					fetch: app.fetch,
					hostname,
					get pendingRequests() {
						const { promise, resolve, reject } =
							Promise.withResolvers<number>()

						nodeServer?.getConnections((error, total) => {
							if (error) reject(error)

							resolve(total)
						})

						return promise as any
					},
					get pendingWebSockets() {
						return 0
					},
					port: port as any,
					publish() {
						return 0
					},
					ref() {
						nodeServer?.ref()
					},
					unref() {
						nodeServer?.unref()
					},
					// fetch is late-bound, nothing to restart
					reload() {
						return serverInfo
					},
					requestIP() {
						throw new Error(
							"This adapter doesn't support Bun requestIP method"
						)
					},
					stop(closeActiveConnections) {
						process.off('beforeExit', onBeforeExit)
						return server.close(closeActiveConnections)
					},
					upgrade() {
						throw new Error(
							"This adapter doesn't support Web Standard Upgrade method"
						)
					},
					url: new URL(
						`http://${hostname === '::' ? 'localhost' : hostname.includes(':') ? `[${hostname}]` : hostname}:${port}`
					),
					[Symbol.dispose]() {
						server.close()
					},
					// @ts-ignore
					raw: server
				} satisfies Server

				// `stop` of the web standard adapter reads `app.server`.
				app.server = serverInfo

				if (callback) callback(serverInfo)

				// @ts-ignore private property
				app.router.http.build?.()

				if (app.event.start)
					for (let i = 0; i < app.event.start.length; i++)
						app.event.start[i].fn(this)

				process.on('beforeExit', onBeforeExit)

				// @ts-ignore private property
				if (app.promisedModules.size)
					// @ts-ignore private property
					app.promisedModules.then(() => app.compile())
			}
		}
	} satisfies ElysiaAdapter
}

export default node
