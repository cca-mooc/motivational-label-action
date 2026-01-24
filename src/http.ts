const DEFAULT_TIMEOUT_MS = 60_000;

type FetchOptions = RequestInit & { timeoutMs?: number };

type FetchResponse = Response;

export async function fetchWithTimeout(
  url: string,
  options: FetchOptions = {},
): Promise<FetchResponse> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`Request to ${url} timed out after ${timeoutMs} ms`);
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
