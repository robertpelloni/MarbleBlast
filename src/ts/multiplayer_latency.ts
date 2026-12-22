/**
 * WIP data-only Ghost Racing latency hook: server ping + smoothing factor only.
 * No WebRTC, no peer connection, no ghost overlay yet.
 */
export class LatencyAnalyzer {
	private pingHistory: number[] = [];

	/** Max latency in milliseconds to allow before we drop ghost frames or snap to position */
	private jitterThreshold = 150;
	private isPinging = false;

	constructor() {}

	/**
	 * Takes a ghost's predicted tick position and linearly interpolates
	 * it back to the true network position over time based on current latency.
	 */
	calculateSmoothingFactor() {
		let avg = this.getAverageLatency();
		if (avg > this.jitterThreshold) {
			// Connection is poor, snap aggressively
			return 1.0;
		}
		// Scale interpolation smoothly based on how bad the ping is
		return Math.max(0.1, avg / this.jitterThreshold);
	}

	/** Measures actual round-trip time to the server via /api/ping */
	async measurePing() {
		if (this.isPinging) return;
		this.isPinging = true;

		let start = performance.now();
		try {
			// Fast fetch with minimal overhead, don't use retryFetch to avoid masking latency
			let response = await fetch('./api/ping', { cache: 'no-store' });
			if (response.ok) {
				let end = performance.now();
				this.recordPing(end - start);
			}
		} catch (e) {
			// If ping fails, record a high latency to simulate a spike
			this.recordPing(this.jitterThreshold * 2);
		} finally {
			this.isPinging = false;
		}
	}

	/**
	 * Planned WebRTC peer-to-peer data channel latency hook (not implemented).
	 * When ghost racing lands, the peer would be pinged via the DataChannel
	 * to build an interpolation baseline separate from server API latency.
	 */
	simulatePeerPing(_peerId: string) {
		// Deterministic stub until WebRTC lands: when RTCDataChannel sends 'PING', measure RTT and feed back here.
		// Fixed 40ms keeps replays/smoothing deterministic (no Math.random in the sim path).
		this.recordPing(40);
	}

	recordPing(ms: number) {
		this.pingHistory.push(ms);
		if (this.pingHistory.length > 50) this.pingHistory.shift();
	}

	getAverageLatency() {
		if (this.pingHistory.length === 0) return 0;
		return this.pingHistory.reduce((a, b) => a + b) / this.pingHistory.length;
	}
}
