// Sample posts data
let posts = [
    {
        id: 1,
        author: 'Sarah Williams',
        handle: 'sarahw',
        avatar: 'https://via.placeholder.com/48',
        content: 'Just launched my new portfolio website! Check it out and let me know what you think. #WebDevelopment #Portfolio',
        image: 'https://via.placeholder.com/500x300',
        timestamp: '2h',
        likes: 342,
        comments: 28,
        retweets: 95,
        liked: false,
        saved: false
    },
    {
        id: 2,
        author: 'Mike Johnson',
        handle: 'mikej',
        avatar: 'https://via.placeholder.com/48',
        content: 'React 18 is amazing! The new features make building complex UIs so much easier.',
        image: null,
        timestamp: '4h',
        likes: 512,
        comments: 89,
        retweets: 234,
        liked: false,
        saved: false
    },
    {
        id: 3,
        author: 'Jane Smith',
        handle: 'janesmith',
        avatar: 'https://via.placeholder.com/48',
        content: 'Started learning TypeScript today. Any tips for a beginner? #TypeScript #Programming',
        image: null,
        timestamp: '6h',
        likes: 189,
        comments: 45,
        retweets: 67,
        liked: false,
        saved: false
    },
    {
        id: 4,
        author: 'Alex Kumar',
        handle: 'alexkumar',
        avatar: 'https://via.placeholder.com/48',
        content: 'Beautiful sunset at the beach today 🌅 #Nature #Photography',
        image: 'https://via.placeholder.com/500x300',
        timestamp: '8h',
        likes: 876,
        comments: 120,
        retweets: 456,
        liked: false,
        saved: false
    }
];

// Parse content for hashtags and mentions
function parseContent(content) {
    if (!content) return '';
    let result = content;
    // Replace hashtags with links
    result = result.replace(/#\w+/g, (match) => {
        const tag = match.replace('#', '');
        return `<a href="explore/tags/${tag}" style="color: var(--primary-color); text-decoration: underline; cursor: pointer;">${match}</a>`;
    });
    // Replace mentions with links
    result = result.replace(/@\w+/g, (match) => {
        const handle = match.replace('@', '');
        return `<a href="users/${handle}" style="color: var(--primary-color); text-decoration: underline; cursor: pointer;">${match}</a>`;
    });
    return result;
}

// Create a post element
function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';
    postDiv.innerHTML = `
        <div class="post-header">
            <img src="${post.avatar}" alt="${post.author}" class="post-avatar">
            <div class="post-meta">
                <span class="post-author">${post.author}</span>
                <span class="post-handle">${post.handle}</span>
                <span class="post-time">${post.timestamp}</span>
            </div>
            <button class="action-btn" onclick="openMenu(event)">⋯</button>
        </div>
        <div class="post-content">
            ${parseContent(post.content)}
        </div>
        ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}
        <div class="post-actions">
            <button class="action-btn" onclick="toggleLike(event, ${post.id})">
                <span>${post.liked ? '❤️' : '🤍'}</span>
                <span class="action-count">${post.likes}</span>
            </button>
            <button class="action-btn" onclick="openComments(${post.id})">
                <span>💬</span>
                <span class="action-count">${post.comments}</span>
            </button>
            <button class="action-btn" onclick="toggleRetweet(event, ${post.id})">
                <span>🔄</span>
                <span class="action-count">${post.retweets}</span>
            </button>
            <button class="action-btn" onclick="sharePost(${post.id})">
                <span>📤</span>
            </button>
            <button class="action-btn" onclick="toggleSave(event, ${post.id})">
                <span>${post.saved ? '🔖' : '📌'}</span>
            </button>
        </div>
    `;
}

// Handle image upload preview
function handleImageUpload(input) {
    const file = input.files[0];
    if (!file) return;
    
    // Only allow images
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        input.value = '';
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const preview = document.getElementById('postImagePreview');
        if (preview) {
            preview.src = e.target.result;
            preview.style.display = 'block';
        }
    };
    reader.readAsDataURL(file);
    
    // Auto-submit the form when image is selected
    const form = input.closest('form');
    if (form) {
        const postBtn = form.querySelector('#postBtn');
        if (postBtn) {
            setTimeout(() => postBtn.click(), 100);
        }
    }
}

// Initialize password toggles
function initPasswordToggles() {
    // Login form toggle
    const loginPassword = document.getElementById('loginPassword');
    const loginToggle = document.querySelector('#loginForm .toggle-password.eye');
    
    if (loginPassword && loginToggle) {
        loginToggle.style.display = 'block';
        loginToggle.addEventListener('click', function() {
            if (loginPassword.type === 'password') {
                loginPassword.type = 'text';
                this.innerHTML = '<span>🙈</span>';
            } else {
                loginPassword.type = 'password';
                this.innerHTML = '<span>👁️</span>';
            }
        });
    }

    // Recovery form toggles
    const recoveryPassword = document.getElementById('recoveryPassword');
    const recoveryToggle = document.querySelector('#recoveryModal .toggle-password.eye');
    
    if (recoveryPassword && recoveryToggle) {
        recoveryToggle.style.display = 'block';
        recoveryToggle.addEventListener('click', function() {
            if (recoveryPassword.type === 'password') {
                recoveryPassword.type = 'text';
                this.innerHTML = '<span>🙈</span>';
            } else {
                recoveryPassword.type = 'password';
                this.innerHTML = '<span>👁️</span>';
            }
        });
    }

    const recoveryConfirmPassword = document.getElementById('recoveryConfirmPassword');
    const confirmToggle = document.querySelector('#recoveryModal .toggle-password.eye:nth-of-type(2)');
    
    if (recoveryConfirmPassword && confirmToggle) {
        confirmToggle.style.display = 'block';
        confirmToggle.addEventListener('click', function() {
            if (recoveryConfirmPassword.type === 'password') {
                recoveryConfirmPassword.type = 'text';
                this.innerHTML = '<span>🙈</span>';
            } else {
                recoveryConfirmPassword.type = 'password';
                this.innerHTML = '<span>👁️</span>';
            }
        });
    }
}

// Toggle like
function toggleLike(event, postId) {