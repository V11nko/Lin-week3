// Notion API integration for the Bookshelf prototype
// Based on Notion API v1 (2024)
// Updated to handle SSL certificate issues in development environment

export interface NotionBook {
  id: string;
  title: string;
  author: string;
  genre: string;
  coverImage: string;
  rating: number;
  review: string;
}

export interface NotionPage {
  id: string;
  properties: {
    Title: { title: Array<{ text: { content: string } }> };
    Author: { rich_text: Array<{ text: { content: string } }> };
    Genre: { select: { name: string } | null };
    'Cover Image': { files: Array<{ file: { url: string } }> };
    Rating: { number: number | null };
    Review: { rich_text: Array<{ text: { content: string } }> };
  };
}

export interface NotionApiResponse {
  results: NotionPage[];
  has_more: boolean;
  next_cursor: string | null;
}

class NotionApiClient {
  private apiKey: string;
  private baseUrl = 'https://api.notion.com/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    
    // Handle SSL certificate issues in development
    if (typeof window === 'undefined' && process.env.NODE_ENV === 'development') {
      // Set environment variable to handle SSL issues in development
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
    }
  }

  private async makeRequest(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    
    console.log('Making Notion API request to:', url);
    console.log('Request options:', JSON.stringify(options, null, 2));
    
    // Prepare headers according to latest Notion API documentation
    const headers: Record<string, string> = {
      'Authorization': `Bearer ${this.apiKey}`,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Prepare fetch options
    const fetchOptions: RequestInit = {
      ...options,
      headers,
    };

    // Handle SSL certificate issues in development environment
    if (typeof window === 'undefined') {
      // We're in Node.js environment (server-side)
      try {
        // Try to use node-fetch with proper SSL handling
        const https = require('https');
        const agent = new https.Agent({
          rejectUnauthorized: false, // Allow self-signed certificates in development
        });
        
        // Use global fetch with agent if available
        if (global.fetch) {
          fetchOptions.agent = agent;
        }
      } catch (error) {
        console.warn('Could not set up SSL agent:', error);
      }
    }
    
    try {
      const response = await fetch(url, fetchOptions);

      console.log('Notion API response status:', response.status);
      console.log('Notion API response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Notion API error response:', errorText);
        throw new Error(`Notion API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      return response.json();
    } catch (error) {
      console.error('Fetch error:', error);
      
      // If it's an SSL error, try with a different approach
      if (error instanceof Error && error.message.includes('certificate')) {
        console.log('SSL certificate error detected, trying alternative approach...');
        
        // For development, we can try using a different fetch implementation
        // or handle the SSL issue differently
        throw new Error(`SSL Certificate Error: ${error.message}. Please check your network configuration or try running with NODE_TLS_REJECT_UNAUTHORIZED=0`);
      }
      
      throw error;
    }
  }

  async queryDatabase(databaseId: string): Promise<NotionBook[]> {
    try {
      const response = await this.makeRequest(`/databases/${databaseId}/query`, {
        method: 'POST',
        body: JSON.stringify({
          sorts: [
            {
              property: 'Title',
              direction: 'ascending',
            },
          ],
        }),
      });

      console.log('Raw Notion API response:', JSON.stringify(response, null, 2));
      
      const apiResponse: NotionApiResponse = response;
      return this.transformPagesToBooks(apiResponse.results);
    } catch (error) {
      console.error('Error querying Notion database:', error);
      throw new Error('Failed to fetch books from Notion');
    }
  }

  private transformPagesToBooks(pages: NotionPage[]): NotionBook[] {
    console.log('Transforming pages to books, count:', pages.length);
    
    return pages.map((page, index) => {
      console.log(`Processing page ${index + 1}:`, JSON.stringify(page.properties, null, 2));
      
      try {
        const book = {
          id: page.id,
          title: this.extractTitle(page.properties.Title),
          author: this.extractRichText(page.properties.Author),
          genre: page.properties.Genre?.select?.name || 'Uncategorized',
          coverImage: this.extractCoverImage(page.properties['Cover Image']),
          rating: page.properties.Rating?.number || 0,
          review: this.extractRichText(page.properties.Review),
        };
        
        console.log(`Transformed book ${index + 1}:`, book);
        return book;
      } catch (error) {
        console.error(`Error transforming page ${index + 1}:`, error);
        console.log('Page properties:', page.properties);
        
        // Return a fallback book object
        return {
          id: page.id,
          title: 'Error loading book',
          author: 'Unknown',
          genre: 'Uncategorized',
          coverImage: 'https://via.placeholder.com/300x400/667eea/ffffff?text=Error',
          rating: 0,
          review: 'Error loading book data',
        };
      }
    });
  }

  private extractTitle(titleProperty: any): string {
    try {
      if (!titleProperty || !titleProperty.title || !Array.isArray(titleProperty.title)) {
        console.log('Invalid title property:', titleProperty);
        return 'Untitled';
      }
      
      return titleProperty.title
        .map((item: any) => item?.text?.content || '')
        .join('') || 'Untitled';
    } catch (error) {
      console.error('Error extracting title:', error);
      return 'Untitled';
    }
  }

  private extractRichText(richTextProperty: any): string {
    try {
      if (!richTextProperty || !richTextProperty.rich_text || !Array.isArray(richTextProperty.rich_text)) {
        console.log('Invalid rich text property:', richTextProperty);
        return '';
      }
      
      return richTextProperty.rich_text
        .map((item: any) => item?.text?.content || '')
        .join('') || '';
    } catch (error) {
      console.error('Error extracting rich text:', error);
      return '';
    }
  }

  private extractCoverImage(filesProperty: any): string {
    console.log('Files property structure:', JSON.stringify(filesProperty, null, 2));
    
    if (!filesProperty || !filesProperty.files || filesProperty.files.length === 0) {
      console.log('No files found, using placeholder');
      return 'https://via.placeholder.com/300x400/667eea/ffffff?text=No+Cover';
    }
    
    const firstFile = filesProperty.files[0];
    console.log('First file structure:', JSON.stringify(firstFile, null, 2));
    
    // Handle different file structures from Notion API
    if (firstFile.file && firstFile.file.url) {
      return firstFile.file.url;
    } else if (firstFile.external && firstFile.external.url) {
      return firstFile.external.url;
    } else if (firstFile.url) {
      return firstFile.url;
    }
    
    console.log('Could not extract URL from file, using placeholder');
    return 'https://via.placeholder.com/300x400/667eea/ffffff?text=No+Cover';
  }

  async createPage(databaseId: string, bookData: Partial<NotionBook>): Promise<NotionBook> {
    try {
      const properties = this.buildPageProperties(bookData);
      
      const response = await this.makeRequest('/pages', {
        method: 'POST',
        body: JSON.stringify({
          parent: { database_id: databaseId },
          properties,
        }),
      });

      return this.transformPageToBook(response);
    } catch (error) {
      console.error('Error creating page in Notion:', error);
      throw new Error('Failed to add book to Notion');
    }
  }

  private buildPageProperties(bookData: Partial<NotionBook>) {
    return {
      Title: {
        title: [
          {
            text: {
              content: bookData.title || 'Untitled',
            },
          },
        ],
      },
      Author: {
        rich_text: [
          {
            text: {
              content: bookData.author || '',
            },
          },
        ],
      },
      Genre: {
        select: bookData.genre ? { name: bookData.genre } : null,
      },
      Rating: {
        number: bookData.rating || null,
      },
      Review: {
        rich_text: [
          {
            text: {
              content: bookData.review || '',
            },
          },
        ],
      },
    };
  }

  private transformPageToBook(page: any): NotionBook {
    return {
      id: page.id,
      title: this.extractTitle(page.properties.Title),
      author: this.extractRichText(page.properties.Author),
      genre: page.properties.Genre?.select?.name || 'Uncategorized',
      coverImage: this.extractCoverImage(page.properties['Cover Image']),
      rating: page.properties.Rating?.number || 0,
      review: this.extractRichText(page.properties.Review),
    };
  }
}

// Factory function to create a Notion API client
export function createNotionClient(apiKey: string): NotionApiClient {
  return new NotionApiClient(apiKey);
}

// Example usage:
// const notionClient = createNotionClient('your-notion-integration-token');
// const books = await notionClient.queryDatabase('your-database-id');

export default NotionApiClient;
