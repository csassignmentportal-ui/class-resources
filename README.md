# Class Resources - Computer Science Group A

A clean, organized platform for sharing course materials for Computer Science Group A students.

## Features

- **Course-based organization**: Resources grouped by course
- **Search functionality**: Quickly find courses by name or code
- **Resource management**: Upload/download PDFs, docs, presentations, and more
- **Responsive design**: Works on mobile and desktop
- **Admin panel**: Add courses and manage resources

## Folder Structure

```
class-resources/
├── index.html          # Main landing page
├── styles.css          # Styling
├── app.js              # Application logic
├── README.md           # This file
├── images/             # Site images
│   └── favicon.ico
└── resources/
    ├── programming1/   # Programming I (CS101)
    ├── programming2/   # Programming II (CS102)
    ├── data-structures/  # Data Structures (CS201)
    ├── database-systems/ # Database Systems (CS202)
    ├── oop/            # Object Oriented Programming (CS301)
    ├── web-development/   # Web Development (CS302)
    ├── software-engineering/ # Software Engineering (CS401)
    └── fyp/            # Final Year Project (CS402)
```

## Adding Resources

### Automatic (Recommended)
1. Click on a course card to open the resource modal
2. Click "Upload Resource" button
3. Select files from your computer
4. Files are immediately available for download

### Manual
Place files directly in the appropriate course folder:
- Programming I: `resources/programming1/`
- Programming II: `resources/programming2/`
- Data Structures: `resources/data-structures/`
- Database Systems: `resources/database-systems/`
- OOP: `resources/oop/`
- Web Development: `resources/web-development/`
- Software Engineering: `resources/software-engineering/`
- FYP: `resources/fyp/`

## Supported File Types

- Documents: `.pdf`, `.doc`, `.docx`
- Presentations: `.ppt`, `.pptx`
- Spreadsheets: `.xlsx`, `.csv`
- Text: `.txt`
- Images: `.jpg`, `.png`
- Archives: `.zip`

## Deployment

### Option 1: GitHub Pages
1. Create a GitHub repository
2. Push the `class-resources` folder contents
3. Enable GitHub Pages in repository settings

### Option 2: Netlify
1. Drag and drop the folder to netlify.com
2. Or connect your Git repository

### Option 3: Vercel
1. Run `vercel` in the class-resources folder
2. Follow the CLI prompts

### Option 4: Local File System
Simply open `index.html` in any modern web browser (note: some features may require a web server).

## Customization

- Update the course names and codes in `app.js`
- Change the class name in `index.html` header
- Modify the color scheme in `styles.css` (CSS variables at the top)