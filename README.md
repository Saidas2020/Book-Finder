# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Book Finder:-

	Problem Understanding:-

		The chosen user need is Book Finder.
		User persona: Alex, a college student who wants to quickly search for books, filter them by author or year, and sort results for easier browsing.

		I interpreted Alex’s requirements as:

			Ability to search books by title.

			Filtering by author name and publication year.

			Sorting results by title or year.

			Showing book cover, title, author(s), and publish year.

			Linking to full details on Open Library.

			Responsive and user-friendly interface with modern design.

	Tech Stack:-

		Framework:- React

		Styling:- CSS Modules (with custom animations & gradient background)

		Data Fetching:- Open Library Search API

		State Management:- React useState

	Features Implemented:-

		Search bar:- searches books by title via Open Library API.

		Filters:- optional filters for author & publish year.

		Sorting options:- title (A–Z/Z–A) and year (oldest/newest).

		Cards with overlay:- book cover, details, and “View Details” link.

		Loading & error handling.

		Responsive design (works on mobile, tablet, desktop).

		Animated gradient background for a polished look.

	Deployment:-

		Can be deployed on CodeSandbox, Vercel, or Netlify.

	Code Files:-

		BookFinder.jsx:- main logic for search, filters, and rendering results.

		BookFinder.module.css:- styling, responsiveness, background animation.

	Use of ChatGPT:-

		While building, I used ChatGPT to refine certain parts of the project:

		Improving UI/UX design (gradient background, hover animations, responsive grid).

		Ensuring the overlay animation works smoothly with transform + opacity.

		Writing CSS animations (fadeIn, slideDown, pulse, shake).

	Prompt Example I used with ChatGPT:-

		“Enhance this CSS with any design you like and make background animated as well and responsive.”

		This helped me get design inspiration for the BookFinder.module.css file. I then adjusted the code to match project needs.

	How to Run:-

		Clone repository or copy files into React project.

		Run npm install.

		Start with npm run dev.

		Enter a book title, apply filters/sorting, and browse results.

	Steps I used to create Project:-
		
		Step 1:- Created Folder using npm create vite@latest .
		
		Step 2:- npm install
			(Faced Error related to npm and disk used chatgpt to solve)
			Link for chatgpt- (https://chatgpt.com/share/68affe7b-6288-8013-8458-2600887cc68a)
			npm install --legacy-peer-deps
		
		Step 3:- Created files named as BookFinder.jsx and BookFinder.module.css