# Fetch & APIs — Teaching Notes
**Audience:** Students who know JS basics (functions, objects, arrays, callbacks) but are new to async/Fetch
**Format:** Single session, ~2.5–3 hrs (7 sub-topics)
**Structure per topic:** Slide talking points → Detailed notes → Live-code demo → Practice exercise

Suggested pacing (adjust live based on energy/questions):

| # | Topic | Time |
|---|-------|------|
| 1 | What Is an API? | 15 min |
| 2 | The Fetch API | 30 min |
| 3 | Working with API Data | 25 min |
| 4 | POST Requests & Sending Data | 25 min |
| 5 | Error Handling & Real-World Patterns | 30 min |
| 6 | CORS & Same-Origin Policy | 20 min |
| 7 | Fetch & APIs — Lab | 30–45 min |

> Note: I reordered 3 and 4 before Error Handling in the teaching sequence — students need to *see fetch working* before they can appreciate *how it breaks*. Your slide deck order (API → Fetch → Errors → Data → POST → CORS → Lab) works too; swap back if you prefer following the deck exactly.

---

## 1. What Is an API?

### Slide talking points
- API = a **contract** for how two programs talk to each other
- Web APIs specifically: your browser/app talks to a **server** over HTTP
- Real-world analogy: a restaurant menu — you don't need to know how the kitchen works, just what you can order and what you'll get back
- Request → Server processes → Response (JSON, usually)

### Detailed notes
Start concrete before abstract. Show a URL like `https://api.github.com/users/octocat` in the browser address bar directly — let them see raw JSON before writing any code. This demystifies "API" as just "a URL that returns data instead of a webpage."

Key vocabulary to nail down here (they'll need it for every later topic):
- **Endpoint** — a specific URL that does one thing (`/users/42`, `/posts`)
- **Request** — what the client sends (method, headers, sometimes a body)
- **Response** — what the server sends back (status code, headers, body)
- **JSON** — the data format almost all modern APIs use; briefly show it's just a JS-object-like string
- **HTTP methods preview** (just name them, don't teach yet): GET (read), POST (create), PUT/PATCH (update), DELETE (remove)

Common misconception to head off: students often think "API" means a whole software library (like "the API of React"). Clarify: today we mean **web/HTTP APIs** specifically — a server you send requests to over the internet.

### Live-code demo
1. Open `https://jsonplaceholder.typicode.com/users/1` directly in browser
2. Point out: this IS the response, no HTML, just data
3. Change the URL to `/users/2`, `/posts`, `/posts/1` — show how the endpoint shape changes the response

### Practice exercise
Give students 3 public API URLs (e.g. `jsonplaceholder.typicode.com`, `api.github.com/users/<their-github-username>`, `restcountries.com/v3.1/name/kenya`). Ask them to:
1. Open each in the browser
2. Identify: what's the "resource" being returned?
3. Write in one sentence what each endpoint seems to do

---

## 2. The Fetch API

### Slide talking points
- `fetch(url)` — the browser's built-in way to make HTTP requests from JS
- Returns a **Promise** — data isn't there instantly
- Two `.then()` steps: one to unwrap the response, one to unwrap the JSON
- `async/await` — same thing, easier to read

### Detailed notes
This is the conceptual crux of the whole session: **fetch is asynchronous**. If students only remember one thing, it should be *"fetch doesn't pause your code — it hands you a promise for later."*

Build it in layers, don't jump straight to async/await:

```js
// Layer 1: fetch alone — show the Promise object in console.log
console.log(fetch('https://jsonplaceholder.typicode.com/users/1'));
// logs: Promise {<pending>}
```

```js
// Layer 2: .then() to get the Response object
fetch('https://jsonplaceholder.typicode.com/users/1')
  .then(response => console.log(response));
// Response object — status: 200, but body isn't JSON yet!
```

```js
// Layer 3: .json() to parse the body — also returns a Promise!
fetch('https://jsonplaceholder.typicode.com/users/1')
  .then(response => response.json())
  .then(data => console.log(data));
```

Then show the same thing with `async/await` — frame it as "same fetch, different syntax for reading it":

```js
async function getUser() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
  const data = await response.json();
  console.log(data);
}
getUser();
```

**Why two `await`/`.then()` steps?** This trips people up. Explain: `fetch()` resolves as soon as headers arrive — it doesn't wait for the whole body to download. `.json()` is a separate async step that reads and parses the body. Worth 2 minutes of emphasis; this is the #1 source of "why do I have two thens" confusion.

Common mistake to demo live and then fix: forgetting `await`/`.then()` and logging the Promise object instead of data ("undefined" or `[object Promise]` confusion).

### Live-code demo
- Fetch a user, log the raw response, then log the parsed data
- Rewrite the same call with async/await side-by-side (split screen or toggle between two code blocks)
- Deliberately forget `await` once, show the resulting bug, then fix it — this is more memorable than getting it right first try

### Practice exercise
Students write a function `getPost(id)` that fetches `jsonplaceholder.typicode.com/posts/{id}` and logs the title to the console, once using `.then()` chaining and once using `async/await`.

---

## 3. Working with API Data

### Slide talking points
- Once you have `data`, it's just a normal JS object/array
- Loop it, filter it, map it, render it — everything they already know
- Nested data is common — learn to read the shape before writing code

### Detailed notes
This section is a relief valve — reassure students there's "nothing new" here, it's their existing JS skills applied to fetched data. That reassurance matters after the async-heavy previous section.

Teach a habit: **before writing any code, `console.log(data)` and expand it in devtools to see the actual shape.** Many bugs at this level come from assuming a shape instead of checking it.

```js
async function getUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();
  console.log(users); // ALWAYS look before you loop

  const names = users.map(user => user.name);
  console.log(names);

  const withCompany = users.filter(user => user.company.name.includes('Group'));
  console.log(withCompany);
}
```

Show one example of nested data access (`user.address.city`, `user.company.name`) since real APIs are rarely flat — this connects to destructuring if they know it:

```js
const { name, address: { city } } = users[0];
```

### Live-code demo
Fetch the users list, then live-demo: `.map()` to get just names, `.filter()` to find users in a specific city, `.find()` to get one user by id.

### Practice exercise
Fetch `jsonplaceholder.typicode.com/posts` and:
1. Log the titles of all posts by `userId === 1`
2. Count how many posts each user has written (reduce, if they know it — otherwise a loop + object)

---

## 4. POST Requests & Sending Data

### Slide talking points
- GET reads data; POST creates it
- `fetch()` takes a second argument: an **options object**
- Need to specify: `method`, `headers`, `body`
- `body` must be a **string** — use `JSON.stringify()`

### Detailed notes
Emphasize the shift: everything so far was `fetch(url)`. Now it's `fetch(url, options)`. Walk through the options object piece by piece — this is where students often copy-paste without understanding each line.

```js
async function createPost() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: 'My Post',
      body: 'This is the content',
      userId: 1
    })
  });
  const data = await response.json();
  console.log(data);
}
```

Explain each piece explicitly, in this order:
1. `method: 'POST'` — tells server "I'm creating something"
2. `headers` — metadata about the request; `'Content-Type': 'application/json'` tells the server "the body is JSON, please parse it that way"
3. `body` — the actual data; **must** be `JSON.stringify()`'d because HTTP bodies are text/bytes, not live JS objects

Common mistake to pre-empt: forgetting `JSON.stringify()` and sending `[object Object]`, or forgetting the `Content-Type` header and having the server ignore/misread the body. If you have time, demo both failures live — it makes the requirement stick.

Note: `jsonplaceholder` is a fake API — it accepts POSTs and echoes back a fake response with an `id`, but doesn't actually persist anything. Tell students this upfront so they don't get confused when the "new" post disappears on refresh.

### Live-code demo
Build the POST request live, piece by piece — start with just `method: 'POST'`, run it (fails/empty), add headers, add body, run it and show the echoed response with a new `id`.

### Practice exercise
Students write a function that POSTs a new post with their own `title`/`body`/`userId`, then logs the returned `id`.

---

## 5. Error Handling & Real-World Patterns

### Slide talking points
- Fetch does **not** throw on HTTP errors (404, 500) — only on network failure
- Always check `response.ok` or `response.status`
- Wrap in `try/catch` for real network failures
- Real APIs are slower/flakier than JSONPlaceholder — plan for it

### Detailed notes
This is the single most important "gotcha" in the whole topic and deserves real emphasis: **`fetch()` only rejects on network-level failure (no internet, DNS failure, CORS block) — a 404 or 500 response is still a "successful" fetch from the Promise's point of view.**

Demo this live — it surprises almost everyone:

```js
async function getMissingUser() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/9999');
  console.log(response.status); // 404
  console.log(response.ok);     // false
  const data = await response.json();
  console.log(data); // {} — no error thrown!
}
```

Then show the fix pattern — check `response.ok` and throw manually:

```js
async function getUserSafe(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Something went wrong:', error.message);
    return null;
  }
}
```

Walk through what `try/catch` actually catches here: network failures (airplane mode, bad URL, CORS — covered next topic) go straight to `catch`. Bad status codes (404/500) do NOT go to `catch` on their own — that's why the manual `throw` inside the `if (!response.ok)` block matters.

Real-world pattern worth showing: a reusable fetch wrapper, since students will rewrite this same try/catch dozens of times in their careers:

```js
async function fetchJSON(url, options = {}) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Fetch failed for ${url}:`, error.message);
    throw error; // re-throw so calling code can also react if needed
  }
}
```

### Live-code demo
1. Fetch a valid user → works
2. Fetch a nonexistent user id → show status 404 with no thrown error
3. Add the `if (!response.ok) throw` fix
4. Break the URL entirely (typo the domain) → now show `catch` actually firing

### Practice exercise
Students take their `getPost(id)` function from earlier and harden it: add `response.ok` checking, wrap in try/catch, and test it against both a valid id and `id=99999`.

---

## 6. CORS & Same-Origin Policy

### Slide talking points
- Browsers block JS from reading responses from a **different origin**, by default
- Origin = protocol + domain + port
- Server must explicitly allow your origin via response headers
- This is a **browser security feature**, not a bug or a fetch limitation

### Detailed notes
Keep this conceptual and light — full CORS server-config is out of scope for a JS-basics-level class, but the *mental model* is important so students don't panic when they hit it later.

Define "origin" concretely with examples on screen:
- `https://example.com` and `https://example.com:3000` → different origins (different port)
- `https://example.com` and `http://example.com` → different origins (different protocol)
- `https://api.example.com` and `https://example.com` → different origins (different subdomain)

Explain the mental model simply: *"When your JS code, running on origin A, tries to fetch from origin B, the browser checks whether B has said 'yes, A is allowed to read my responses.' If not, the browser blocks the JS from reading it — even though the request often still reaches the server."*

Important nuance worth stating explicitly: CORS is enforced by the **browser**, not by fetch itself, and it's about protecting the *user*, not the server. This is why tools like Postman or curl aren't blocked by CORS — there's no browser enforcing it.

What a CORS error looks like in the console (show a screenshot or reproduce live if you have a non-CORS-enabled endpoint handy) — students need to recognize the error message shape so they don't mistake it for "my code is broken."

Briefly mention (don't deep-dive) that this is fixed **server-side** via an `Access-Control-Allow-Origin` header — not something they patch from the client. Good to say explicitly: "you cannot fix a CORS error by changing your fetch call" — this saves a lot of frustrated debugging later.

### Live-code demo
If you have access to a known CORS-blocked endpoint, trigger it live and show the console error. If not, describe the error message verbatim from a screenshot and have students identify the phrase "has been blocked by CORS policy."

### Practice exercise
Give students 3 pairs of URLs and ask "same origin or different origin?" — mix protocol, port, and subdomain differences. This is a quick, low-stakes way to check the concept landed before the lab.

---

## 7. Fetch & APIs — Lab

### Structure
Since this is the capstone, keep it project-shaped rather than a worksheet. Suggested lab: **build a small "User Directory" mini-app** using `jsonplaceholder.typicode.com`.

### Suggested lab tasks (scale to your remaining time)
1. Fetch and display a list of users (name + email) — GET + data handling
2. Click a user to fetch and show their posts — GET with dynamic id in the URL
3. Add a form to create a new post for the selected user — POST + body/headers
4. Handle a "user not found" case gracefully — error handling pattern from section 5
5. (Stretch) Show a loading state while fetching, and an error message if the fetch fails

### Facilitation notes
- Let students work in pairs if the group is mixed-level — pairs surface the "wait, why two `await`s" confusion faster than solo work
- Walk the room during tasks 1–2; these are where the async mental model either clicks or doesn't
- Reserve last 10 minutes for 2–3 students to demo what they built, even if incomplete — normalizes that debugging fetch bugs live is expected, not a sign of failure

---

## Quick-reference cheat sheet (good as a takeaway slide)

```js
// GET
const response = await fetch(url);
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data = await response.json();

// POST
const response = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload)
});
```

**Remember:**
- `fetch()` only rejects on network failure — always check `response.ok`
- `.json()` is a second async step — don't forget the second `await`
- `body` must be a string — always `JSON.stringify()`
- CORS errors are fixed on the server, not in your fetch call
