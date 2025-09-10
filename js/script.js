document.querySelector('button').addEventListener('click', function () {
    fetch('https://api.adviceslip.com/advice')
        .then(response => response.json())
        .then(data => {
            document.getElementById('adviceID').textContent = data.slip.id;
            document.getElementById('advice').textContent = `"${data.slip.advice}"`;
        })
        .catch(error => console.error('Error fetching advice:', error));
});

document.getElementById('copyAdvice').addEventListener('click', function () {
    const advice = document.getElementById('advice').textContent;
    navigator.clipboard.writeText(advice).then(function() {
        alert('Advice copied to clipboard!');
    }, function(err) {
        console.error('Could not copy text: ', err);
    });
});