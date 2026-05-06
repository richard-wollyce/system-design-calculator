export interface LatencyThroughputInput {
	latencyMs: number; //milliseconds
	workers: number; //number of workers/threads
}

export interface LatencyThroughputResult {
	latencyMs: number; // normalized input
	latencySec: number; // converted to seconds
	workers: number; // normalized input
	throughputRps: number; // req/s
	concurrency: number; // Little's Law: L =  λ * W
}

/**
 * This function calculates latency, throughput, and concurrency based on the provided latency in milliseconds and the number of workers. It validates the input parameters to ensure they are within acceptable ranges and then performs the necessary calculations to return the results in a structured format.
 * Calculates latency, throughput, and concurrency based on the given latency and number of workers.
 * @param input - An object containing latency in milliseconds and the number of workers.
 * @returns An object containing the calculated latency in seconds, throughput in requests per second, and concurrency.
 * @throws Will throw an error if latency is not a finite number greater than 0 or if workers is not a positive integer.
 */
export function calcLatencyThroughput(
	input: LatencyThroughputInput,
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
