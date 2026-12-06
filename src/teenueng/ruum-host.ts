function devRuumFlag(): boolean {
	if (!import.meta.env.DEV) return false;
	const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
	return env?.RUUM_DEV === "1";
}

export function isRuumHost(url: URL): boolean {
	return (
		url.hostname === "ruum.teenueng.com" ||
		url.hostname === "ruum.localhost" ||
		devRuumFlag()
	);
}

export function ruumBasePath(url: URL): string {
	return isRuumHost(url) ? "" : "/ruum";
}
