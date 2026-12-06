const featuredProject = document.querySelector('#featured-project');
const photoToggle = document.querySelector('#photo-toggle');
const photoState = document.querySelector('#photo-state');
const beforePhoto = featuredProject.querySelector('.hero-before');
const afterPhoto = featuredProject.querySelector('.hero-after');

photoToggle.hidden = false;
photoToggle.addEventListener('click', () => {
  const showAfter = featuredProject.classList.toggle('show-after');
  beforePhoto.setAttribute('aria-hidden', String(showAfter));
  afterPhoto.setAttribute('aria-hidden', String(!showAfter));
  photoState.textContent = showAfter ? 'Site cleared' : 'Before demolition';
  photoToggle.firstChild.textContent = showAfter ? 'View before ' : 'Take it down ';
});

const comparisonSlider = document.querySelector('#comparison-slider');
const comparisonPhotos = comparisonSlider.closest('.comparison-photos');
const updateComparison = () => comparisonPhotos.style.setProperty('--split', `${comparisonSlider.value}%`);

comparisonSlider.hidden = false;
document.querySelector('#comparison-hint').hidden = false;
comparisonSlider.addEventListener('input', updateComparison);
updateComparison();
