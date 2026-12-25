# Adding a case study

There is no build step. A new study takes one new page, one line of data and one entry on the Case Studies page.

1. **Copy a page.** Start from `domain-controller-migration.html` and save it with a short name, such as `azure-branch-network.html`. Change the title, description, heading, summary list (`glance`), facts, diagram, sections and related links. Delete any part the project doesn't need.
2. **Add one line to `STUDIES` in `site-data.js`.** This puts the study in search and in the previous and next links. Order in the list is reading order.

   ```js
   ["azure-branch-network.html", "Azure branch network", "Lab", "identity networking", "Azure VNet NSG Terraform AZ-104"],
   ```

3. **Add an entry to `case-studies.html`.** Copy one `<article class="job" data-areas="...">` block under "More case studies". Change the title, status, summary, tools and `data-areas`.
4. **Update the count.** The homepage link says "See all nine case studies", and the line above it says "four more".
5. **Refresh the cache.** Replace `?v=cs1` with a new value in every HTML file, so visitors don't keep an old menu or search list.

## Status labels

| Label | Use it when |
|---|---|
| Production | People rely on it at a school today |
| Pilot | Real users or devices, on purpose a small number |
| Configuration review | I examined and documented it. The fixes are separate work |
| Architecture design | Planned and not deployed |
| Lab | Built in a test environment. No client or users |

An Azure project in my own subscription is a **Lab**, even if everything in it is real.

## Areas for the filter

`identity` (identity and cloud), `servers` (servers and monitoring), `networking`, `endpoints`, `automation`. Use one or two.

## Diagrams

`<ol class="flow">` draws a chain of steps and turns vertical on small screens. Add `class="gate"` to a step that can stop the process, or `class="trouble"` to the step that failed. Use `class="flow planned"` for a design that isn't deployed.

## Before publishing

- Remove school, client, staff and student names, domains, hostnames, addresses, tenant IDs and serial numbers. Check the HTML source, comments, image names and search words too.
- Check each number against its source. Say where a figure is an estimate.
- Say what hasn't been tested.
- Open the page at phone width, search for it, and use the previous and next links.
