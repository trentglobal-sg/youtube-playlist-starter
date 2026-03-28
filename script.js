// EXAMPLE: Function to play a video in the iframe
// Students should use this as reference
function playVideo(embedUrl) {
    const videoFrame = document.getElementById('currentVideo');
    videoFrame.src = embedUrl;
}

// EXAMPLE: Sample SweetAlert2 popup for editing a video
// Students need to implement the actual functionality
async function editVideo() {
    const result = await Swal.fire({
        title: 'Edit Video',
        html:
            '<input id="swal-edit-url" class="swal2-input" placeholder="YouTube URL" value="https://www.youtube.com/watch?v=dQw4w9WgXcQ">' +
            '<input id="swal-edit-desc" class="swal2-input" placeholder="Description" value="Sample description">',
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'Update Video',
        preConfirm: function() {
            return [
                document.getElementById('swal-edit-url').value,
                document.getElementById('swal-edit-desc').value
            ]
        }
    });
    
    if (result.isConfirmed) {
        // TODO: Students should implement the logic to update the video
        await Swal.fire('Updated!', 'Video has been updated', 'success');
    }
}

// EXAMPLE: Sample SweetAlert2 popup for deleting a video
// Students need to implement the actual functionality
async function deleteVideo() {
    const result = await Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!'
    });
    
    if (result.isConfirmed) {
        // TODO: Students should implement the logic to delete the video
        await Swal.fire('Deleted!', 'Video has been deleted', 'success');
    }
}

// EXAMPLE: Sample SweetAlert2 popup for adding a video
// Students need to implement the actual functionality
document.getElementById('addVideoBtn').addEventListener('click', async function() {
    const result = await Swal.fire({
        title: 'Add New Video',
        html:
            '<input id="swal-input1" class="swal2-input" placeholder="YouTube URL">' +
            '<input id="swal-input2" class="swal2-input" placeholder="Description">',
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'Add Video',
        preConfirm: function() {
            return [
                document.getElementById('swal-input1').value,
                document.getElementById('swal-input2').value
            ]
        }
    });
    
    if (result.isConfirmed) {
        // TODO: Students should implement the logic to:
        // 1. Get the values from result.value[0] (URL) and result.value[1] (description)
        // 2. Convert YouTube watch URL to embed URL
        // 3. Create a video object with youtubeUrl and description
        // 4. Add the video to the playlist array
        // 5. Update the playlist display
        
        await Swal.fire('Success!', 'Video added to playlist', 'success');
    }
});

// TODO: Students should implement:
// - Array to store video objects (each with youtubeUrl and description properties)
// - Function to add video to array and update display
// - Function to delete video from array and update display
// - Function to edit video details
// - Function to convert YouTube watch URL to embed URL
// - Function to render playlist items dynamically
