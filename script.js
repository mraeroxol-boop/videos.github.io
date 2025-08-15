const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('searchInput');
let historyData = [];

function getYouTubeID(url) {
  if(url.includes('youtu.be/')) return url.split('youtu.be/')[1].split('?')[0];
  else return new URL(url).searchParams.get('v');
}

function displayVideos(videos) {
  gallery.innerHTML = '';
  videos.forEach(video => {
    const videoId = getYouTubeID(video.url);
    if(!videoId) return;

    const card = document.createElement('div');
    card.className = 'video-card';

    // Thumbnail link
    const link = document.createElement('a');
    link.href = video.url;
    link.target = "_blank";

    const img = document.createElement('img');
    img.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    img.alt = video.title;

    link.appendChild(img);
    card.appendChild(link);

    // **Title below thumbnail**
    const titleDiv = document.createElement('div');
    titleDiv.className = 'video-title';
    titleDiv.textContent = video.title;
    card.appendChild(titleDiv);

    // Add to history
    link.addEventListener('click', () => {
      if(!historyData.includes(video)) historyData.push(video);
    });

    gallery.appendChild(card);
  });
}

function showHome() { displayVideos(videosData); }
function showHistory() { displayVideos(historyData); }

searchInput.addEventListener('input', () => {
  const term = searchInput.value.toLowerCase();
  displayVideos(videosData.filter(v => v.title.toLowerCase().includes(term)));
});

function toggleMenu() {
  const menu = document.querySelector('.menu-items');
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

// Initial load
displayVideos(videosData);
