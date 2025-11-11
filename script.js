let qrCodeInstance;

function generateQRCode() {
    var text = document.getElementById('qrInput').value;
    document.getElementById('qrcode').innerHTML = '';

    qrCodeInstance = new QRCode(document.getElementById('qrcode'), {
        text: text,
        width: 200,
        height: 200,
        correctLevel: QRCode.CorrectLevel.L
    });

    // Show download button after creating QR code
    document.getElementById('downloadBtn').style.display = 'inline-block';
}

document.getElementById('downloadBtn').addEventListener('click', function() {
    const qr = document.querySelector('#qrcode img') || document.querySelector('#qrcode canvas');

    if (qr) {
        const a = document.createElement('a');
        a.href = qr.src || qr.toDataURL();
        a.download = 'qrcode.png';
        a.click();
    }
});
