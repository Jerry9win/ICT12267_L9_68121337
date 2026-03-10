const messageInput = document.getElementById('message');
const charCountDisplay = document.getElementById('charCount');

messageInput.addEventListener('input', function() {
    const currentLength = messageInput.value.length;
    
    charCountDisplay.textContent = currentLength;

    if (currentLength >= 180) {
        charCountDisplay.classList.remove('bg-secondary');
        charCountDisplay.classList.add('bg-danger');
    } else {
        charCountDisplay.classList.remove('bg-danger');
        charCountDisplay.classList.add('bg-secondary');
    }
});

document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('ขอบคุณสำหรับข้อเสนอแนะ! ข้อมูลของคุณถูกบันทึกเรียบร้อยแล้ว');
    this.reset();
    charCountDisplay.textContent = 0;
});