import handler, {
	createScheduledHandler,
	EmDashRoom,
	EmDashRoomSite,
	PluginBridge,
} from "@emdash-cms/cloudflare/worker";

export { EmDashRoom, EmDashRoomSite, PluginBridge };

const emdash = {
	...handler,
	scheduled: createScheduledHandler(),
};

export default {
	...emdash,
	async fetch(
		request: Request<unknown, IncomingRequestCfProperties<unknown>>,
		env: unknown,
		ctx: ExecutionContext,
	): Promise<Response> {
		const url = new URL(request.url);
		if (url.hostname === "teenueng.com") {
			url.hostname = "www.teenueng.com";
			return Response.redirect(url.toString(), 301);
		}
		return emdash.fetch(request, env, ctx);
	},
} satisfies ExportedHandler;
