export function normalizeBookingRef(value: string): string {
	return value.trim().toLowerCase();
}

export function normalizeEmail(value: string): string {
	return value.trim().toLowerCase();
}

export function isValidBookingRef(value: string): boolean {
	return /^[0-9a-f-]{8,36}$/.test(value);
}

export function isValidEmail(value: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function publicBookingStatus(status: string): string {
	return status === "checked-in" ? "attended" : status;
}
