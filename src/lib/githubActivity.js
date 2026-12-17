const API_BASE = "https://api.github.com";
const CACHE_DURATION_MS = 5 * 60 * 1000;

let cachedActivity = null;
let cacheExpiresAt = 0;
let pendingRequest = null;

async function fetchGitHubJson(path) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
    },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const responseText = await response.text();
    const error = new Error(`GitHub returned HTTP ${response.status}.`);
    const remaining = response.headers.get("x-ratelimit-remaining");
    const retryAfter = response.headers.get("retry-after");
    const resetAt = Number(response.headers.get("x-ratelimit-reset"));
    const retryAfterSeconds = Number(retryAfter);

    error.status = response.status;
    error.rateLimited =
      response.status === 429 ||
      (response.status === 403 &&
        (remaining === "0" || retryAfter !== null || /rate limit/i.test(responseText)));
    error.retryAt =
      retryAfter !== null
        ? Number.isFinite(retryAfterSeconds)
          ? Date.now() + retryAfterSeconds * 1000
          : Date.parse(retryAfter)
        : Number.isFinite(resetAt) && resetAt > 0
          ? resetAt * 1000
          : null;
    throw error;
  }

  return response.json();
}

function isRateLimitError(error) {
  return error instanceof Error && error.rateLimited === true;
}

export function getGitHubActivity({ refresh = false } = {}) {
  if (!refresh && cachedActivity && Date.now() < cacheExpiresAt) {
    return Promise.resolve(cachedActivity);
  }

  if (!refresh && pendingRequest) return pendingRequest;

  const endpoints = [
    ["profile", "/users/Ouckland"],
    ["repositories", "/users/Ouckland/repos?sort=updated&per_page=6"],
    ["events", "/users/Ouckland/events/public?per_page=10"],
  ];

  const request = Promise.allSettled(endpoints.map(([, path]) => fetchGitHubJson(path))).then(
    (results) => {
      const activity = {
        profile: null,
        repositories: [],
        events: [],
        errors: [],
        updatedAt: new Date().toISOString(),
      };

      results.forEach((result, index) => {
        const [key] = endpoints[index];
        if (result.status === "rejected") {
          activity.errors.push({
            endpoint: key,
            rateLimited: isRateLimitError(result.reason),
            retryAt: result.reason?.retryAt ?? null,
          });
          return;
        }

        const value = result.value;
        if (key === "profile" && typeof value === "object" && value !== null) {
          activity.profile = value;
        } else if (key === "repositories" && Array.isArray(value)) {
          activity.repositories = value;
        } else if (key === "events" && Array.isArray(value)) {
          activity.events = value;
        } else {
          activity.errors.push({ endpoint: key, rateLimited: false, retryAt: null });
        }
      });

      if (activity.profile || activity.repositories.length || activity.events.length) {
        cachedActivity = activity;
        cacheExpiresAt = Date.now() + CACHE_DURATION_MS;
      }

      return activity;
    },
  );

  pendingRequest = request;
  const clearPending = () => {
    if (pendingRequest === request) pendingRequest = null;
  };
  request.then(clearPending, clearPending);

  return request;
}
