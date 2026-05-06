import { describe, expect, it } from "vitest";
import { calcBdp } from "./bdp";

describe("calcBdp", () => {
	it("should calculate BDP in bits and bytes correctly", () => {
		const result = calcBdp({
			bandwidthMbps: 100, // 100 Mbps
			rttMs: 5, // 5 ms
		});
		expect(result.bandwidthMbps).toBe(100);
		expect(result.bandwidthBps).toBe(100000000); // 100 Mbps in bits per second
		expect(result.rttMs).toBe(5);
		expect(result.rttSec).toBe(0.005); // 5 ms in seconds
		expect(result.bdpBits).toBe(500000); // BDP in bits
		expect(result.bdpBytes).toBe(62500); // BDP in bytes
	});

	it("should throw when bandwidth is 0 or less", () => {
		expect(() =>
			calcBdp({
				bandwidthMbps: 0,
				rttMs: 5,
			}),
		).toThrow();
	});

	it("should throw when RTT is 0 or less", () => {
		expect(() =>
			calcBdp({
				bandwidthMbps: 100,
				rttMs: 0,
			}),
		).toThrow();
	});
});
