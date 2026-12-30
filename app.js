document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-test-btn');
    
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            alert('মক টেস্ট শুরু হতে যাচ্ছে!');
        });
    }
});
