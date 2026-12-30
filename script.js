document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('button');

    if (button) {
        button.addEventListener('click', () => {
            alert('Facebook connection is coming soon! We will set up secure Facebook login next.');
        });
    }
});
