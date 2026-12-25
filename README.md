# Jacob Engel

I work for a managed IT provider in Minnesota, primarily supporting K–12 charter schools. Depending on the day, I might be working through a help desk ticket, reviewing Group Policy or figuring out why a device is getting a different configuration than I expected.

A lot of my PowerShell work starts with a task I've had to repeat at more than one school.

I write up the production work, including what went wrong and what’s still untested, in my [case studies](https://jacobe-us.github.io/jacobe-us/case-studies.html).

## What I've been working on

- [Creating staff and student accounts](https://github.com/jacobe-us/hybrid-school-user-provisioning-template). If the AD account gets created and Google Workspace fails, where do you pick back up? The script records the last completed step and checks both accounts before activation. Here's [how to resume a run](https://github.com/jacobe-us/hybrid-school-user-provisioning-template/blob/main/docs/recovery.md).
- [Reviewing a UniFi network](https://github.com/jacobe-us/k12-unifi-network-reference). I start with where each SSID puts a device and what that device needs to reach. The [change worksheet](https://github.com/jacobe-us/k12-unifi-network-reference/blob/main/grc/change-workbook.md) covers what to test before moving more displays.
- [Sorting through Group Policy](https://github.com/jacobe-us/k12-gpo-baseline). I put together 16 policy examples and a [pilot procedure](https://github.com/jacobe-us/k12-gpo-baseline/blob/main/docs/deploy-and-verify.md) for checking what actually applies to a user or computer.
- [Managing shared iPads in Mosyle](https://github.com/jacobe-us/k12-mosyle-ipad-baseline). The [sample assessment](https://github.com/jacobe-us/k12-mosyle-ipad-baseline/blob/main/docs/assessment.md) shows how I'd follow up when only part of a cart gets the restrictions.
- [Deploying printers through Group Policy](https://github.com/jacobe-us/gpo-printer-deploy-template). The computer installs the queue at startup. The sign-in script waits for it before setting the user's default. I included a [two-user pilot](https://github.com/jacobe-us/gpo-printer-deploy-template/blob/main/docs/pilot.md) to check that on a shared PC.

These examples are adapted from work I've done at schools. Client configurations stay private.

I'm currently studying for AZ-104. I hold CompTIA A+, Network+, Security+ and AWS Certified Cloud Practitioner.

[LinkedIn](https://www.linkedin.com/in/jacob-engel-system-administration/)
