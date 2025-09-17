# Clinical NLP Analysis Pipeline

A React-based web application that performs comprehensive Natural Language Processing (NLP) analysis on clinical notes using Google's Gemini AI. This tool provides healthcare professionals and researchers with automated analysis capabilities for clinical text data.

## Features

- **PHI Removal**: Automatically redact personally identifiable information
- **Named Entity Recognition (NER)**: Identify medical entities (diseases, drugs, procedures, anatomy, symptoms)
- **Relation Extraction**: Discover relationships between drugs and diseases
- **Text Classification**: Categorize clinical note types
- **Sentiment Analysis**: Analyze emotional tone of clinical text
- **Topic Modeling**: Extract main topics and keywords
- **Text Preprocessing**: Tokenization, normalization, and lemmatization

## Prerequisites

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **Google Gemini API Key** (required for AI analysis)

## Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd clinical-nlp-analysis-pipeline
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Configuration

### API Key Setup

The application requires a Google Gemini API key to function. You need to set this up before running the application.

1. **Get your Gemini API Key**
   - Visit [Google AI Studio](https://aistudio.google.com/)
   - Create an account or sign in
   - Generate an API key

2. **Configure the environment variable**
   
   Create a `.env.local` file in the project root directory:
   ```bash
   GEMINI_API_KEY=your_actual_api_key_here
   ```

   **⚠️ Important Security Notes:**
   - Never commit your API key to version control
   - The `.env.local` file is already included in `.gitignore`
   - Replace `your_actual_api_key_here` with your actual Gemini API key

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is occupied).

### Production Build

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Usage

1. **Open the application** in your web browser
2. **Enter clinical text** in the input panel on the left
3. **Select analysis tasks** you want to perform:
   - PHI Removal
   - Named Entity Recognition
   - Relation Extraction
   - Classification
   - Sentiment Analysis
   - Topic Modeling
   - Preprocessing
4. **Click "Analyze Note"** to process the text
5. **View results** in the results panel on the right

## Project Structure

```
clinical-nlp-analysis-pipeline/
├── components/           # React components
│   ├── Accordion.tsx    # Collapsible content component
│   ├── CodeBlock.tsx    # Code display component
│   ├── ContentDisplay.tsx # Content rendering component
│   ├── InputPanel.tsx   # Input form and task selection
│   ├── NERDisplay.tsx   # Named entity visualization
│   ├── PipelineDemo.tsx # Demo component
│   ├── ResultsPanel.tsx # Analysis results display
│   └── Sidebar.tsx      # Navigation sidebar
├── services/            # API and business logic
│   ├── geminiService.ts # Google Gemini AI integration
│   └── nlpService.ts    # NLP processing utilities
├── App.tsx             # Main application component
├── constants.tsx       # Application constants
├── types.ts           # TypeScript type definitions
├── index.tsx          # Application entry point
├── index.html         # HTML template
├── vite.config.ts     # Vite configuration
├── tsconfig.json      # TypeScript configuration
├── package.json       # Dependencies and scripts
└── .env.local         # Environment variables (create this)
```

## Technical Details

### Environment Variables

The application uses Vite's environment variable system:
- Environment variables are loaded from `.env.local`
- The `GEMINI_API_KEY` is injected into the build process
- Variables are available as `process.env.GEMINI_API_KEY` in the code

### API Integration

The application integrates with Google's Gemini AI through the `@google/genai` package:
- Structured JSON responses using response schemas
- Error handling for API failures
- Configurable analysis tasks

### Security Considerations

- API keys are handled securely through environment variables
- PHI removal functionality helps protect patient privacy
- Client-side processing with secure API communication

## Troubleshooting

### Common Issues

1. **"API key is undefined" error**
   - Ensure `.env.local` file exists in the project root
   - Verify the API key is correctly set: `GEMINI_API_KEY=your_key_here`
   - Restart the development server after adding the API key

2. **"Failed to parse JSON response" error**
   - This usually indicates an issue with the Gemini API response
   - Check your API key validity
   - Verify your Gemini API quota hasn't been exceeded

3. **Application won't start**
   - Ensure Node.js version 16+ is installed
   - Run `npm install` to install dependencies
   - Check for any error messages in the console

### Development Tips

- Use browser developer tools to inspect network requests
- Check the console for detailed error messages
- The application includes comprehensive error handling and logging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and research purposes. Please ensure compliance with healthcare data regulations when processing real clinical data.

## Disclaimer

This tool is for informational and research purposes only. It should not be used as a substitute for professional medical judgment or for making clinical decisions. Always verify results and consult with healthcare professionals when working with clinical data.