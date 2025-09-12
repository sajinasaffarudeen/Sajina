document.getElementById('learn-more').addEventListener('click', () => {

    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });

});

document.getElementById('send-btn').addEventListener('click', (e) => {

    e.preventDefault();

    alert('Message sent!');

});