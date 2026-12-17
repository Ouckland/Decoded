import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Github, Star } from "lucide-react";
import { getGitHubActivity } from "../lib/githubActivity";

const PROFILE_URL = "https://github.com/Ouckland";

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function formatNumber(value) {
  return typeof value === "number" && Number.isFinite(value)
    ? new Intl.NumberFormat().format(value)
    : "—";
}

function getPublicEventDescription(event) {
  const payload = event.payload ?? {};

  switch (event.type) {
    case "PushEvent":
      return "Pushed updates to";
    case "CreateEvent":
      if (payload.ref_type === "repository") return "Created repository";
      if (payload.ref_type === "branch") {
        return `Created branch${payload.ref ? ` ${payload.ref}` : ""} in`;
      }
      if (payload.ref_type === "tag") {
        return `Created tag${payload.ref ? ` ${payload.ref}` : ""} in`;
      }
      return null;
    case "DeleteEvent":
      return payload.ref_type === "branch" || payload.ref_type === "tag"
        ? `Deleted ${payload.ref_type}${payload.ref ? ` ${payload.ref}` : ""} in`
        : null;
    case "ForkEvent":
      return "Forked";
    case "WatchEvent":
      return "Starred";
    case "IssuesEvent":
      return (
        {
          opened: "Opened an issue in",
          closed: "Closed an issue in",
          reopened: "Reopened an issue in",
        }[payload.action] ?? "Updated an issue in"
      );
    case "IssueCommentEvent":
      return "Commented on an issue in";
    case "PullRequestEvent":
      if (payload.action === "opened") return "Opened a pull request in";
      if (payload.action === "closed" && payload.pull_request?.merged) {
        return "Merged a pull request in";
      }
      if (payload.action === "closed") return "Closed a pull request in";
      return "Updated a pull request in";
    case "PullRequestReviewEvent":
      return "Reviewed a pull request in";
    case "PullRequestReviewCommentEvent":
      return "Commented on a pull request in";
    case "ReleaseEvent":
      return payload.action === "published" ? "Published a release in" : null;
    default:
      return null;
  }
}

function getEventUrl(event) {
  const repoUrl = `https://github.com/${event.repo.name}`;
  const candidate =
    event.payload?.pull_request?.html_url ??
    event.payload?.issue?.html_url ??
    event.payload?.release?.html_url;

  if (!candidate) return repoUrl;

  try {
    const url = new URL(candidate);
    return url.protocol === "https:" && url.hostname === "github.com" ? url.href : repoUrl;
  } catch {
    return repoUrl;
  }
}

function Stat({ label, value }) {
  return (
    <div className="border-t border-border py-5">
      <p className="label">{label}</p>
      <p className="display mt-2 text-3xl">{formatNumber(value)}</p>
    </div>
  );
}

function RateLimitMessage({ errors }) {
  const limited = errors.filter((error) => error.rateLimited);
  if (limited.length === 0) return null;

  const retryAt = limited
    .map((error) => error.retryAt)
    .filter((value) => typeof value === "number" && Number.isFinite(value))
    .sort((a, b) => a - b)[0];
  const retryDate = retryAt ? formatDate(retryAt) : null;

  return (
    <p>
      GitHub&rsquo;s public API rate limit was reached.
      {retryDate ? ` Try again after ${retryDate}.` : " Try again in a little while."}
    </p>
  );
}

function GitHubErrorNotice({ errors, onRetry, fatal = false }) {
  if (errors.length === 0 && !fatal) return null;

  const isRateLimited = errors.some((error) => error.rateLimited);

  return (
    <div
      role={fatal ? "alert" : "status"}
      className="mt-8 border-y border-border py-5 text-sm text-muted-foreground"
    >
      {isRateLimited ? (
        <RateLimitMessage errors={errors} />
      ) : (
        <p>
          {fatal
            ? "GitHub activity could not be loaded."
            : "Some GitHub information could not be loaded."}
        </p>
      )}
      <button
        type="button"
        onClick={onRetry}
        className="label mt-3 text-foreground transition-colors hover:text-primary"
      >
        Try again
      </button>
    </div>
  );
}

function RecentRepositories({ repositories }) {
  return (
    <div>
      <h3 className="label border-b border-border pb-4">Recently updated repositories</h3>
      {repositories.length > 0 ? (
        <ul className="divide-y divide-border">
          {repositories.map((repository) => (
            <li key={repository.id} className="py-5">
              <a
                href={repository.html_url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-medium transition-colors hover:text-primary"
              >
                {repository.name}
                <ArrowUpRight
                  size={14}
                  className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              {repository.description && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {repository.description}
                </p>
              )}
              <div className="label mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                {repository.language && <span>{repository.language}</span>}
                <span className="inline-flex items-center gap-1">
                  <Star size={12} aria-hidden="true" />
                  {formatNumber(repository.stargazers_count)}
                </span>
                {formatDate(repository.updated_at) && (
                  <span>Updated {formatDate(repository.updated_at)}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-5 text-sm text-muted-foreground">No public repositories were returned.</p>
      )}
    </div>
  );
}

function RecentPublicActivity({ events }) {
  const meaningfulEvents = events
    .map((event) => {
      const description = getPublicEventDescription(event);
      if (!description || !event.repo?.name || !event.repo?.url) return null;
      return { event, description };
    })
    .filter(Boolean);

  return (
    <div>
      <h3 className="label border-b border-border pb-4">Recent public activity</h3>
      {meaningfulEvents.length > 0 ? (
        <ul className="divide-y divide-border">
          {meaningfulEvents.map(({ event, description }, index) => (
            <li
              key={`${event.id ?? event.created_at}-${event.repo.name}-${index}`}
              className="flex flex-wrap items-baseline gap-x-2 gap-y-1 py-4 text-sm"
            >
              <span className="text-muted-foreground">{description}</span>
              <a
                href={getEventUrl(event)}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-primary"
              >
                {event.repo.name}
              </a>
              {formatDate(event.created_at) && (
                <span className="label">{formatDate(event.created_at)}</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-5 text-sm text-muted-foreground">No recent public activity to display.</p>
      )}
    </div>
  );
}

export default function Activity() {
  const [activity, setActivity] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);
  const reduceMotion = useReducedMotion();
  const hasData =
    activity &&
    (activity.profile || activity.repositories.length > 0 || activity.events.length > 0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);

    getGitHubActivity({ refresh: retry > 0 })
      .then((result) => {
        if (active) setActivity(result);
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [retry]);

  return (
    <section id="activity" className="border-t border-border px-[6vw] py-24">
      <motion.div
        initial={false}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="label">On GitHub</p>
            <h2 className="display mt-4 text-[clamp(2rem,5vw,4rem)]">A Peek Into My Dev Life</h2>
          </div>
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="label inline-flex items-center gap-2 transition-colors hover:text-primary"
          >
            View GitHub profile
            <ArrowUpRight size={14} />
          </a>
        </div>

        {loading && !activity && (
          <p className="mt-10 border-y border-border py-8 text-sm text-muted-foreground">
            Loading public GitHub activity&hellip;
          </p>
        )}

        {loadError && !activity && (
          <GitHubErrorNotice errors={[]} fatal onRetry={() => setRetry((value) => value + 1)} />
        )}

        {activity && (
          <>
            <div className="mt-10 grid grid-cols-2 gap-x-6 sm:grid-cols-3 sm:gap-x-10">
              <Stat label="Public repositories" value={activity.profile?.public_repos} />
              <Stat label="Followers" value={activity.profile?.followers} />
              <Stat label="Following" value={activity.profile?.following} />
            </div>

            <GitHubErrorNotice
              errors={activity.errors}
              fatal={!hasData}
              onRetry={() => setRetry((value) => value + 1)}
            />

            {hasData && (
              <div className="mt-10 grid gap-12 border-t border-border pt-8 lg:grid-cols-2 lg:gap-16">
                <RecentRepositories repositories={activity.repositories} />
                <RecentPublicActivity events={activity.events} />
              </div>
            )}

            {!hasData && !loading && activity.errors.length === 0 && (
              <div className="mt-8 border-y border-border py-6 text-sm text-muted-foreground">
                <p>No public GitHub information is available right now.</p>
                <button
                  type="button"
                  onClick={() => setRetry((value) => value + 1)}
                  className="label mt-3 text-foreground transition-colors hover:text-primary"
                >
                  Try again
                </button>
              </div>
            )}

            <p className="label mt-8">Updated {formatDate(activity.updatedAt) ?? "recently"}</p>
          </>
        )}
      </motion.div>
    </section>
  );
}
