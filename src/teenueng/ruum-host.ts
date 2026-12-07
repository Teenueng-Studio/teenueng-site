declare const __RUUM_DEV__: boolean;

export function isRuumHost(url: URL): boolean {
	return (
		__RUUM_DEV__ ||
		url.hostname === "ruum.teenueng.com" ||
		url.hostname === "ruum.localhost"
	);
}

export function ruumBasePath(url: URL): string {
	return isRuumHost(url) ? "" : "/ruum";
}
