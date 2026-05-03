export type BandwidthInputMbps = number;
export type RttInputMs = number;

export interface BdpInput {
    bandwidthMbps: BandwidthInputMbps;
    rttMs: RttInputMs;
}

export interface BdpResult {
    bandwidthMbps: number;
    bandwidthBps: number;
    rttMs: number;
    rttSec: number;
    bdpBits: number;
    bdpBytes: number;
}

export function calcBdp(
    input: BdpInput
): BdpResult {
    const { bandwidthMbps, rttMs } = input;

    let bandwidthBps = 0;
    let rttSec = 0;
    let bdpBits = 0;
    let bdpBytes = 0;

    if (!Number.isFinite(bandwidthMbps) || bandwidthMbps <= 0) {
        throw new Error("Bandwidth must be a finite number greater than 0.")
    }

    if (!Number.isFinite(rttMs) || rttMs <= 0) {
        throw new Error("RTT must be a finite number greater than 0.")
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
    }
}
