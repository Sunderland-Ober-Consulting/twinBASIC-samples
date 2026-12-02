
function sendHostAMessage()
{
    // to send a message to the host, we call window.chrome.webview.postMessage 
    window.chrome.webview.postMessage('This is a message from javascript.  Have a nice day.');
}

// changed this from the WebView2 async example, as CEF 49 doesn't support async, so use promises instead
function testHostCalculator() 
{
    var value = Math.floor(Math.random() * 100000);

    // Use the host-exposed COM object and handle the async result with .then()
    chrome.webview.hostObjects.myCalculator.MultiplyByTen(value).then((result) => {
        alert(
            '[COM Calculator test]\r\n\r\n' +
            'myCalculator.MultiplyByTen(' + value.toString() + ')' +
            ' \r\n => result (from tB): ' + result.toString()
        );
    });
}

// to listen to messages from the host (twinBASIC), we listen to the 'message' event
//   in the host app you can then call PostWebMessage() to send us a message
window.chrome.webview.addEventListener('message', (e) =>
    {
        alert('message from the host:\r\n\r\n' + e.data);
    })

var timer;
function startTimer()
{
    if (timer) alert('Timer already running!');

    timer = setInterval(() =>
        {
            let timerDiv = document.getElementById('timerDiv');
            timerDiv.innerText = 'Current Time: ' + new Date(Date.now()).toUTCString();
        }, 1000);
}

function multiplyTheseNumbers(a, b)
{
    return a * b;
}