const codeInput = document.getElementById('code-input');
const saveBtn = document.getElementById('save-btn');
const statusMessage = document.getElementById('status-message');

saveBtn.addEventListener('click', function () {
    const content = codeInput.value.trim();

    if (content === '') {
        statusMessage.textContent = 'Lütfen paylaşmadan önce bir metin veya kod yapıştırın!';
        statusMessage.style.color = '#ff6b6b';
        codeInput.focus();
        return;
    }

    
    
    const pasteData = {
        content: content,
        createdAt: new Date().toISOString()
    };

    console.log('Sunucuya gönderilmeye hazır veri:', pasteData);

    statusMessage.textContent = `"başarıyla doğrulandı! (Konsolda)`;
    statusMessage.style.color = '#2ecc71';
});