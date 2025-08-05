# Chartastic

Chartastic is a web application that allows you to upload, analyze, and visualize your Excel data with AI-powered insights. Simply upload your `.xls`, `.xlsx`, or `.csv` file, and Chartastic will automatically generate interactive charts and provide a summary of key trends in your data.

## Features

- **Excel File Upload:** Easily upload your `.xls`, `.xlsx`, and `.csv` files.
- **Multiple Chart Types:** Visualize your data using Bar, Line, Pie, and Scatter charts.
- **Interactive Visualizations:** Dynamically change the X and Y axes to explore your data.
- **AI-Powered Insights:** Generate a concise summary of key trends and patterns in your data using Genkit.
- **Responsive Design:** A clean and modern interface that works on all devices.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **AI:** [Genkit](https://firebase.google.com/docs/genkit)
- **UI:** [React](https://react.dev/), [shadcn/ui](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
- **Charting:** [Recharts](https://recharts.org/)
- **File Parsing:** [SheetJS](https://sheetjs.com/)
- **Deployment:** Firebase App Hosting

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en) (v20 or later)
- [npm](https://www.npmjs.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/chartastic.git
    cd chartastic
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of your project and add your Gemini API key:
    ```
    GEMINI_API_KEY=your_gemini_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Usage

1.  Click the **"New Upload"** button or drag and drop an Excel/CSV file onto the upload area.
2.  Once the file is processed, you will see a chart configuration panel and a visualization of your data.
3.  Use the dropdown menus in the **Chart Configuration** card to select the columns for the X and Y axes.
4.  Choose your desired chart type (Bar, Line, Pie, or Scatter).
5.  Click the **"Generate Insights"** button to get an AI-powered summary of your data.
