function markdownToHTML(markdownText)
{
    return window.markdownit({breaks:true}).render(markdownText);
}

function setDocumentHTML(htmlText)
{
    window.document.body.innerHTML = htmlText;
}

function setDocumentText(text)
{
    window.document.body.innerText = text;
}