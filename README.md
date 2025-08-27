# Aura Audio

https://aura-audio.vercel.app/

This is a Next.js web application for Aura Audio, a fictional online store for premium headphones. The application is built with Next.js, React, Tailwind CSS, and Genkit for AI-powered product recommendations.

## Features

*   **Modern Landing Page:** A beautiful and responsive landing page featuring a hero section, product listings, and a call-to-action.
*   **Product Showcase:** Displays a list of headphone products with images, descriptions, and prices.
*   **AI-Powered Recommendations:** Uses Genkit and the Gemini API to provide personalized product recommendations to users.
*   **Email Signup:** A form for users to subscribe to a newsletter.
*   **Responsive Design:** The application is designed to work on various screen sizes, from mobile to desktop.

## Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/)
*   **UI Library:** [React](https://react.dev/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
*   **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit)
*   **Icons:** [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18 or later)
*   npm

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/beepboopshru/aura-audio.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Create a `.env.local` file in the root of the project and add your Gemini API key:
    ```
    GEMINI_API_KEY=YOUR_API_KEY
    ```
4.  Run the development server
    ```sh
    npm run dev
    ```

The application will be available at `http://localhost:9002`.
