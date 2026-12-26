# Take 5 Improv website

The website for [Take 5 Improv](https://www.take5improv.com), written in plain HTML and hosted free on GitHub Pages.
There is nothing to build: edit a file, commit it, and the site updates in a minute or two.

| To change | Edit |
| --- | --- |
| Words, shows, links | `index.html` (each section is labelled with a comment) |
| Colors, fonts, spacing | `css/style.css` (colors are at the top) |
| Pictures | `images/` |
| The next show and dates on the home page | the HOME and UPCOMING SHOWS blocks in `index.html` (after each show, move both to the next dates and ticket links) |
| The yellow class strip, and the class dates and price | the CLASS STRIP and CLASSES blocks in `index.html` (take the strip out when the class is full or has started) |
| Director's Cut page | `directors-cut/index.html` (after each show, update the next show at the top, the dates list, and the search engine details above `</head>`) |
| Mission and values, past engagements, podcast | `about/index.html` |
| Forwards for the removed 2026 event pages | `events/` (each sends old links to the About page) |
| Where take5improv.com/tickets sends people | the address in `tickets/index.html`, in three places |
| The cast's sign-in page, take5improv.com/cast | `cast/index.html` |
| The title and description shown in search results | `<title>` and the `description` and `og:` lines at the top of each page |
| Pages listed for search engines | `sitemap.xml` (add a line for each new page) |
| The `[BoxOffice]` and `[Education]` tags on form emails | `data-tag` in the contact form and `subject` in the class signup, both in `index.html` |
| Where form messages go | `WEB3FORMS_KEY` at the top of `js/main.js` |

After changing `css/style.css` or `js/main.js`, change the `?v=` date after those file names in every page that uses them.
Otherwise returning visitors can see new pages with the old styling for about 10 minutes.

The fonts, Young Serif and Bitter, are open source (license in `fonts/OFL.txt`).
