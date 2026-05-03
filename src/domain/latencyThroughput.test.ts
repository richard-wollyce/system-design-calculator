import { describe, expect, it } from "vitest";
import { calcLatencyThroughput } from "./latencyThroughput";

describe("calcLatencyThroughput", () => {
    it("should calculate latency, throughput and concurrency correctly", () => {
        const result = calcLatencyThroughput({
            latencyMs: 200,
            workers: 4,
        });

        expect(result.latencyMs).toBe(200);
        expect(result.latencySec).toBe(0.2);
        expect(result.workers).toBe(4);
        expect(result.throughputRps).toBe(20);
        expect(result.concurrency).toBe(4);
    });

    it("should throw when latency is 0 or less", () => {
        expect(() =>
            calcLatencyThroughput({
                latencyMs: 0,
                workers: 4,
            })
        ).toThrow();
    });


    it("should throw when workers is not a positive integer", () => {
        expect(() =>
            calcLatencyThroughput({
                latencyMs: 200,
                workers: 2.5,
            })
        ).toThrow();
    });
});