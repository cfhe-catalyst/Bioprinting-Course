# 3D & 4D Bioprinting Certificate Course

A responsive, single-page course information website for the Center for Healthcare Entrepreneurship (CfHE), IIT Hyderabad. It uses semantic HTML, CSS, and vanilla JavaScript, with locally stored SVG scientific illustrations and no build step or backend.

## Run locally

Open `index.html` in a browser. For local development, VS Code's Live Server extension can serve the folder, but it is not required.

## Publish with GitHub Pages

1. Add the project files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the repository's intended publishing branch and the repository root (`/`) as the folder, then save. This workspace has no `.git` metadata, so its branch cannot be identified here.
5. GitHub Pages will publish the site at the repository's project URL. All CSS, JavaScript, and image paths are relative, so the page works under a project URL.

No build process or repository settings are changed by this project.

## Content to confirm before launch

- Official registration URL (set `REGISTRATION_URL` near the top of `js/script.js`).
- Course dates, duration, fees, seats, and registration deadline.
- Final eligibility and prerequisites.
- Confirmed curriculum, delivery format, lab activities, facilities, and printer access.
- Capstone scope, mentorship arrangements, and whether experimental prototypes are included.
- Certification conditions and an official course enquiry email.
- Any course-approved photography and official social links.

The page deliberately avoids claiming specific dates, fees, facilities, equipment, certification terms, or guaranteed experimental access. Course projects are described as potentially concept-based. The registration CTA points to the visible announcement placeholder until an official URL is supplied. The WhatsApp number is included as provided.

## Assets

The bioprinter hero visual, course activity illustrations, and favicon are original local SVG assets in `assets/`. Official CfHE and IIT Hyderabad logos and the faculty portrait are stored locally. The institutional site is [cfhe.org.in](https://cfhe.org.in/); the instructor details link to the [official IIT Hyderabad faculty profile](https://iith.ac.in/bme/falguni/).
