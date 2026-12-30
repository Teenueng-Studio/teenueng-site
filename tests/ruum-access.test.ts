import { describe, expect, test } from "bun:test";
import { isValidBookingRef, isValidEmail, publicBookingStatus } from "../src/utils/ruum-booking-access";

describe("booking access helpers", () => {
	test("accepts booking references and emails used for lookup", () => {
		expect(isValidBookingRef("aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee")).toBe(true);
		expect(isValidBookingRef("aaaaaaaa")).toBe(true);
		expect(isValidBookingRef("nope")).toBe(false);
		expect(isValidEmail("mali@example.com")).toBe(true);
		expect(isValidEmail("not-an-email")).toBe(false);
	});

	test("maps legacy checked-in status to attended", () => {
		expect(publicBookingStatus("checked-in")).toBe("attended");
		expect(publicBookingStatus("confirmed")).toBe("confirmed");
	});
});
