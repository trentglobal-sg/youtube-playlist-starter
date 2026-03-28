# YouTube Video Manager - Student Assessment

## Overview
Build a YouTube Video Manager application that allows users to manage a playlist of YouTube videos. Users should be able to add, edit, delete, and play videos from their playlist.

## Requirements

### 1. Data Structure
- Create an array to store video objects
- Each video object must have the following properties:
  - `youtubeUrl`: The YouTube video URL (string)
  - `description`: A description of the video (string)

### 2. Add Video Functionality
- When the "Add Video" button is clicked, display a SweetAlert2 modal (already implemented as example)
- Collect the YouTube URL and description from the user
- Convert the YouTube watch URL (e.g., `https://www.youtube.com/watch?v=VIDEO_ID`) to an embed URL (e.g., `https://www.youtube.com/embed/VIDEO_ID`)
- Create a new video object and add it to the playlist array
- Update the playlist display to show the new video
- Display a success message using SweetAlert2

### 3. Edit Video Functionality
- When the "Edit" button is clicked on a playlist item, display a SweetAlert2 modal (already implemented as example)
- Pre-fill the modal with the current video's URL and description
- Allow the user to modify the values
- Update the video object in the array with the new values
- Refresh the playlist display
- Display a success message using SweetAlert2

### 4. Delete Video Functionality
- When the "Delete" button is clicked on a playlist item, display a confirmation SweetAlert2 modal (already implemented as example)
- If confirmed, remove the video object from the array
- Refresh the playlist display
- Display a success message using SweetAlert2

### 5. Play Video Functionality
- When the "Play" button is clicked, load the video into the iframe player (already implemented as example)
- The video should play in the video player section at the top of the page

### 6. Dynamic Playlist Rendering
- Create a function to dynamically generate playlist items from the array
- Each playlist item should display:
  - Video title/description
  - YouTube URL
  - Play, Edit, and Delete buttons
- The playlist should update whenever videos are added, edited, or deleted
- Remove the static example playlist items and replace them with dynamically generated ones

## Technical Requirements

### HTML
- Use Bootstrap 5 for styling (already included)
- Use SweetAlert2 for modal dialogs (already included)
- Maintain the existing structure and layout

### JavaScript
- Use `async/await` syntax for asynchronous operations
- Use normal `function` syntax (not arrow functions) for consistency
- Implement proper error handling
- Use descriptive variable and function names

### Functions to Implement
1. `convertToEmbedUrl(watchUrl)` - Convert YouTube watch URL to embed URL
2. `renderPlaylist()` - Dynamically generate and display all playlist items
3. `addVideoToPlaylist(url, description)` - Add a new video to the array and update display
4. `updateVideo(index, url, description)` - Update an existing video in the array
5. `deleteVideoFromPlaylist(index)` - Remove a video from the array and update display

## Hints

### Converting YouTube URLs
- Watch URL format: `https://www.youtube.com/watch?v=VIDEO_ID`
- Embed URL format: `https://www.youtube.com/embed/VIDEO_ID`
- You can use string methods like `split()` or regular expressions to extract the video ID

### Dynamic HTML Generation
- Use `innerHTML` to update the playlist container
- Build HTML strings using template literals for better readability
- Remember to add event listeners to dynamically created buttons

### Data Persistence (Optional Challenge)
- Use `localStorage` to save the playlist array
- Load the saved playlist when the page loads
- This allows the playlist to persist across page refreshes

## Getting Started
1. Open `index.html` in a web browser
2. Examine the existing code structure
3. Review the example implementations in `script.js`
4. Start by implementing the data structure (array)
5. Implement the `renderPlaylist()` function
6. Complete each feature one at a time
7. Test thoroughly after each implementation

## Resources
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3/)
- [SweetAlert2 Documentation](https://sweetalert2.github.io/)
- [YouTube Embed API](https://developers.google.com/youtube/iframe_api_reference)

Good luck!
