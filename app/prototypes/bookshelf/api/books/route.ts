import { NextRequest, NextResponse } from 'next/server';
import { createNotionClient } from '../../utils/notionApi';

// This would typically be stored in environment variables
const NOTION_API_KEY = process.env.NOTION_API_KEY || 'your-notion-integration-token';
const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID || 'your-database-id';

export async function GET() {
  try {
    console.log('📚 Bookshelf API: GET request received');
    console.log('Bookshelf API: Checking environment variables...');
    console.log('NOTION_API_KEY exists:', !!NOTION_API_KEY);
    console.log('NOTION_API_KEY starts with "secret_":', NOTION_API_KEY?.startsWith('secret_'));
    console.log('NOTION_API_KEY starts with "ntn_":', NOTION_API_KEY?.startsWith('ntn_'));
    console.log('NOTION_DATABASE_ID exists:', !!NOTION_DATABASE_ID);
    console.log('NOTION_DATABASE_ID length:', NOTION_DATABASE_ID?.length);
    
    // Check if we have the required environment variables
    if (!NOTION_API_KEY || NOTION_API_KEY === 'your-notion-integration-token') {
      console.warn('⚠️ Notion API key not configured, falling back to mock data');
      console.log('Current NOTION_API_KEY value:', NOTION_API_KEY);
      // Fall back to mock data if not configured
    } else if (!NOTION_API_KEY.startsWith('secret_') && !NOTION_API_KEY.startsWith('ntn_')) {
      console.warn('⚠️ Notion API key format appears incorrect (should start with "secret_" or "ntn_"), falling back to mock data');
      console.log('Current NOTION_API_KEY value:', NOTION_API_KEY);
      // Fall back to mock data if format is wrong
    } else if (!NOTION_DATABASE_ID || NOTION_DATABASE_ID === 'your-database-id') {
      console.warn('⚠️ Notion Database ID not configured, falling back to mock data');
      console.log('Current NOTION_DATABASE_ID value:', NOTION_DATABASE_ID);
      // Fall back to mock data if not configured
    } else {
      // Use the actual Notion API
      console.log('✅ Bookshelf API: Attempting to connect to Notion...');
      console.log('Using API key:', NOTION_API_KEY.substring(0, 10) + '...');
      console.log('Using Database ID:', NOTION_DATABASE_ID);
      
      try {
        const notionClient = createNotionClient(NOTION_API_KEY);
        const books = await notionClient.queryDatabase(NOTION_DATABASE_ID);
        console.log('✅ Bookshelf API: Successfully fetched', books.length, 'books from Notion');
        return NextResponse.json(books);
      } catch (notionError) {
        console.error('❌ Notion API call failed:', notionError);
        console.warn('⚠️ Falling back to mock data due to Notion API error');
        // Fall back to mock data if Notion API fails
      }
    }

    // Mock data for demonstration (fallback)
    const mockBooks = [
      {
        id: '1',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        genre: 'Classic Literature',
        coverImage: 'https://covers.openlibrary.org/b/id/8232571-M.jpg',
        rating: 4.5,
        review: 'A masterpiece of American literature that captures the essence of the Jazz Age with beautiful prose and complex characters.'
      },
      {
        id: '2',
        title: 'Dune',
        author: 'Frank Herbert',
        genre: 'Science Fiction',
        coverImage: 'https://covers.openlibrary.org/b/id/8232572-M.jpg',
        rating: 5.0,
        review: 'An epic science fiction novel that creates a rich, detailed universe with complex politics and ecology.'
      },
      {
        id: '3',
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        genre: 'Classic Literature',
        coverImage: 'https://covers.openlibrary.org/b/id/8232573-M.jpg',
        rating: 4.8,
        review: 'A powerful story about justice, prejudice, and growing up in the American South during the 1930s.'
      },
      {
        id: '4',
        title: '1984',
        author: 'George Orwell',
        genre: 'Dystopian Fiction',
        coverImage: 'https://covers.openlibrary.org/b/id/8232574-M.jpg',
        rating: 4.7,
        review: 'A chilling vision of totalitarianism that remains relevant today, exploring themes of surveillance and control.'
      },
      {
        id: '5',
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        genre: 'Fantasy',
        coverImage: 'https://covers.openlibrary.org/b/id/8232575-M.jpg',
        rating: 4.9,
        review: 'A delightful adventure story that serves as the perfect introduction to Middle-earth and Tolkien\'s rich mythology.'
      },
      {
        id: '6',
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        genre: 'Romance',
        coverImage: 'https://covers.openlibrary.org/b/id/8232576-M.jpg',
        rating: 4.6,
        review: 'A witty and insightful exploration of love, marriage, and social class in Regency England.'
      },
      {
        id: '7',
        title: 'The Catcher in the Rye',
        author: 'J.D. Salinger',
        genre: 'Classic Literature',
        coverImage: 'https://covers.openlibrary.org/b/id/8232577-M.jpg',
        rating: 4.3,
        review: 'A coming-of-age story that explores themes of alienation and the transition from childhood to adulthood.'
      },
      {
        id: '8',
        title: 'Foundation',
        author: 'Isaac Asimov',
        genre: 'Science Fiction',
        coverImage: 'https://covers.openlibrary.org/b/id/8232578-M.jpg',
        rating: 4.4,
        review: 'A groundbreaking science fiction series that explores the fall and rise of galactic civilizations.'
      }
    ];

    return NextResponse.json(mockBooks);
  } catch (error) {
    console.error('Error fetching books:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Detailed error:', errorMessage);
    return NextResponse.json(
      { error: `Failed to fetch books: ${errorMessage}` },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const bookData = await request.json();
    
    // Check if we have the required environment variables
    if (!NOTION_API_KEY || NOTION_API_KEY === 'your-notion-integration-token') {
      console.warn('Notion API key not configured, using mock response');
      // Mock response for demonstration (fallback)
      const newBook = {
        id: Date.now().toString(),
        ...bookData,
      };
      return NextResponse.json(newBook);
    } else {
      // Use the actual Notion API
      const notionClient = createNotionClient(NOTION_API_KEY);
      const newBook = await notionClient.createPage(NOTION_DATABASE_ID, bookData);
      return NextResponse.json(newBook);
    }
  } catch (error) {
    console.error('Error creating book:', error);
    return NextResponse.json(
      { error: 'Failed to create book' },
      { status: 500 }
    );
  }
}
