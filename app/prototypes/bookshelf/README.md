# 📚 My Bookshelf - Reading Tracker Prototype

A vibrant and engaging reading tracker powered by Notion API, designed to showcase your personal book collection in a beautiful gallery format.

## ✨ Features

- **Beautiful Gallery Layout**: Display your books in an elegant grid with hover effects
- **Comprehensive Book Information**: Title, Author, Genre, Cover Image, Rating, and Review
- **Interactive Book Details**: Click any book to view detailed information in a modal
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Vibrant gradients, smooth animations, and clean typography
- **Statistics Dashboard**: View your reading statistics at a glance

## 🎨 Design Features

- **Vibrant Color Scheme**: Purple-to-blue gradient background with modern aesthetics
- **Neumorphic Cards**: Glass-morphism book cards with soft shadows
- **Smooth Animations**: Hover effects, transitions, and interactive elements
- **Star Ratings**: Visual star rating system for each book
- **Genre Color Coding**: Each genre has its own unique color
- **Responsive Grid**: Adaptive layout that works on all screen sizes

## 🚀 Quick Start

1. **Navigate to the prototype**:
   ```
   http://localhost:3000/prototypes/bookshelf
   ```

2. **View your bookshelf**: The prototype loads with sample data to demonstrate the UI

## 🔧 Notion API Integration

### Setup Instructions

1. **Create a Notion Integration**:
   - Go to [notion.so/my-integrations](https://notion.so/my-integrations)
   - Click "New integration"
   - Give it a name (e.g., "My Bookshelf")
   - Copy the integration token

2. **Create a Notion Database**:
   - Create a new page in Notion
   - Add a database with these properties:
     - **Title** (Title property)
     - **Author** (Rich text property)
     - **Genre** (Select property with options like: Classic Literature, Science Fiction, Fantasy, Romance, etc.)
     - **Cover Image** (Files property)
     - **Rating** (Number property)
     - **Review** (Rich text property)

3. **Share Database with Integration**:
   - Go to your database page
   - Click "Share" → "Invite"
   - Add your integration

4. **Configure Environment Variables**:
   ```bash
   # Create .env.local file in project root
   NOTION_API_KEY=your_notion_integration_token
   NOTION_DATABASE_ID=your_database_id
   ```

5. **Handle SSL Certificate Issues** (if needed):
   ```bash
   # For development with SSL issues, use:
   npm run dev:ssl
   # Or set environment variable:
   NODE_TLS_REJECT_UNAUTHORIZED=0 npm run dev
   ```

6. **Test the Connection**:
   - The API will automatically try to connect to Notion
   - If connection fails, it will fall back to mock data
   - Check the browser console for connection status

### Database Schema

Your Notion database should have these properties:

| Property Name | Type | Description |
|---------------|------|-------------|
| Title | Title | The book's title |
| Author | Rich Text | The book's author |
| Genre | Select | Book genre (Classic Literature, Science Fiction, etc.) |
| Cover Image | Files | Book cover image |
| Rating | Number | Personal rating (1-5) |
| Review | Rich Text | Personal review/thoughts |

## 📱 Responsive Design

The prototype is fully responsive and includes:

- **Desktop**: Full grid layout with hover effects
- **Tablet**: Adapted grid with optimized spacing
- **Mobile**: Single-column layout with touch-friendly interactions

## 🎯 Key Components

### Main Components

- **BookshelfPage**: Main component with book grid and modal
- **BookCard**: Individual book display with hover effects
- **BookModal**: Detailed book information modal
- **Statistics**: Reading statistics dashboard

### API Integration

- **NotionApiClient**: Handles Notion API communication
- **API Routes**: Secure server-side API endpoints
- **Data Transformation**: Converts Notion data to app format

## 🛠️ Technical Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: CSS Modules with modern features
- **API**: Notion API v1 (2024)
- **Icons**: Unicode emojis and symbols
- **Fonts**: Inter font family

## 🎨 Customization

### Colors and Themes

You can customize the appearance by modifying the CSS variables in `styles.module.css`:

```css
/* Main gradient background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Genre colors */
const colors = {
  'Classic Literature': '#8B4513',
  'Science Fiction': '#4169E1',
  'Dystopian Fiction': '#DC143C',
  'Fantasy': '#9370DB',
  'Romance': '#FF69B4',
  // Add more genres as needed
};
```

### Adding New Features

1. **New Book Properties**: Add to the Notion database and update the TypeScript interfaces
2. **Filtering**: Add genre or rating filters
3. **Search**: Implement book search functionality
4. **Sorting**: Add sorting options (by rating, date added, etc.)

## 📊 Sample Data

The prototype includes sample books to demonstrate the interface:

- The Great Gatsby (Classic Literature)
- Dune (Science Fiction)
- To Kill a Mockingbird (Classic Literature)
- 1984 (Dystopian Fiction)
- The Hobbit (Fantasy)
- Pride and Prejudice (Romance)
- The Catcher in the Rye (Classic Literature)
- Foundation (Science Fiction)

## 🔮 Future Enhancements

- **Reading Progress Tracking**: Add pages read, reading time
- **Reading Goals**: Set and track annual reading goals
- **Book Recommendations**: AI-powered book suggestions
- **Social Features**: Share reviews and reading progress
- **Import/Export**: Import from Goodreads, export to CSV
- **Dark Mode**: Toggle between light and dark themes

## 🐛 Troubleshooting

### Common Issues

1. **Books not loading**: Check API endpoint and network connection
2. **Notion API errors**: Verify integration token and database permissions
3. **SSL Certificate errors**: Use `npm run dev:ssl` or set `NODE_TLS_REJECT_UNAUTHORIZED=0`
4. **Images not displaying**: Check image URLs and CORS settings
5. **Responsive issues**: Test on different screen sizes
6. **API key format**: Ensure your Notion token starts with `secret_` or `ntn_`

### Debug Mode

Enable debug logging by adding this to your browser console:
```javascript
localStorage.setItem('debug', 'bookshelf:*');
```

## 📄 License

This prototype is created for educational and demonstration purposes.

---

**Happy Reading! 📖✨**
