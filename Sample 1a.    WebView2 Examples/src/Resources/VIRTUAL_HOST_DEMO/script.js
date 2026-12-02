
function sendHostAMessage()
{
    // to send a message to the host, we call window.chrome.webview.postMessage 
    window.chrome.webview.postMessage('This is a message from javascript.  Have a nice day.');
}

async function testHostCalculator()
{
    let value = Math.floor(Math.random() * 100000);

    // here we can use COM objects that have been exposed from the host using AddObject()
    // we use `await` within this `async` function in order to wait for the result 
    // to come back from tB (asynchronously)
    let result = await chrome.webview.hostObjects.myCalculator.MultiplyByTen(value);

    alert('[COM Calculator test]\r\n\r\nmyCalculator.MultiplyByTen(' + value.toString() + 
            ') \r\n => result (from tB): ' + result.toString());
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