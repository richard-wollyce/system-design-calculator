export interface BdpInput {
	bandwidthMbps: number;
	rttMs: number;
}

export interface BdpResult {
	bandwidthMbps: number;
	bandwidthBps: number;
	rttMs: number;
	rttSec: number;
	bdpBits: number;
	bdpBytes: number;
}
/**
 * This function calculates the Bandwidth-Delay Product (BDP) based on the provided bandwidth in Mbps and round-trip time (RTT) in milliseconds. It validates the input parameters to ensure they are within acceptable ranges and then performs the necessary calculations to return the results in a structured format, including BDP in both bits and bytes.
 * Calculates the Bandwidth-Delay Product (BDP) based on the given bandwidth and RTT.
 * @param input - An object containing bandwidth in Mbps and RTT in milliseconds.
 * @return An object containing the calculated bandwidth in bits per second, RTT in seconds, and BDP in both bits and bytes.
 * @throws Will throw an error if bandwidth is not a finite number greater than 0 or if RTT is not a finite number greater than 0.
 */
export function calcBdp(input: BdpInput): BdpResult {
	const { bandwidthMbps, rttMs } = input;

	let bandwidthBps = 0;
	let rttSec = 0;
	let bdpBits = 0;
	let bdpBytes = 0;

	if (!Number.isFinite(bandwidthMbps) || bandwidthMbps <= 0) {
		throw new Error("Bandwidth must be a finite number greater than 0.");
	}

	if (!Number.isFinite(rttMs) || rttMs <= 0) {
		throw new Error("RTT must be a finite number greater than 0.");
	}

	bandwidthBps = bandwidthMbps * 1_000_000;
	rttSec = rttMs / 1000;

	bdpBits = bandwidthBps * rttSec;
	bdpBytes = bdpBits / 8;

	return {
		bandwidthBps,
		bandwidthMbps,
		rttMs,
		rttSec,
		bdpBits,
		bdpBytes,
	};
}
