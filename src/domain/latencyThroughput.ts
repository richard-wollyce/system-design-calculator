export type LatencyInputMs = number; //milliseconds
export type WorkersCount = number; //number of workers/threads

export interface LatencyThroughputInput {
    latencyMs: LatencyInputMs;
    workers: WorkersCount;
}

export interface LatencyThroughputResult {
    latencyMs: number;          // normalized input
    latencySec: number;         // converted to seconds
    workers: number;            // normalized input
    throughputRps: number;      // req/s
    concurrency: number;        // Little's Law: L =  λ * W
}

export function calcLatencyThroughput (
    input: LatencyThroughputInput
): LatencyThroughputResult {
    const { latencyMs, workers } = input;

    if (!Number.isFinite(latencyMs) || latencyMs <= 0) {
        throw new Error("Latency must be a finite number greater than 0.");
    }
    
    if (!Number.isInteger(workers) || workers <= 0) {
        throw new Error("Workers must be a positive integer.");
    }

    const latencySec = latencyMs / 1000;
    const throughputRps = workers / latencySec;
    const concurrency = throughputRps * latencySec;

    return {
        latencyMs,
        latencySec,
        workers,
        throughputRps,
        concurrency,
    };
}