# Decoded

My portfolio.

## Public GitHub activity

The home page fetches public data for [Ouckland](https://github.com/Ouckland)
directly from GitHub's REST API. It does not use a backend route, API token,
GitHub App, OAuth flow, or visitor account connection.

The browser requests:

- `GET https://api.github.com/users/Ouckland`
- `GET https://api.github.com/users/Ouckland/repos?sort=updated&per_page=6`
- `GET https://api.github.com/users/Ouckland/events/public?per_page=10`

Successful results are cached in memory for five minutes while the page is open.
The browser can also use GitHub's own HTTP caching headers. Since requests are
made by each visitor's browser, GitHub's unauthenticated API rate limits apply.
The activity section reports rate limits and provides a retry action.

GitHub's contribution calendar is not available from a reliable public REST
endpoint. Its contribution history is exposed through GraphQL, which requires
authentication. The portfolio therefore shows real recent public events instead
of an invented calendar or contribution count.

The section does not require environment variables, secrets, or authorization
flows; it uses only public GitHub data.
